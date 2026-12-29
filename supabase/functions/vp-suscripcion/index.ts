// vp-suscripcion · Pago de Premium DENTRO de NVO Plus (sin salir a Stripe Checkout).
//
//  action "iniciar"   → crea (o reutiliza) la suscripción en estado "incompleta"
//                       y devuelve el client_secret para el formulario de tarjeta
//                       (Stripe Payment Element) que se muestra en la app.
//  action "confirmar" → después de pagar: revisa en Stripe que la suscripción
//                       ya esté activa y escribe profiles.paid_until al momento.
//                       (El webhook stripe-webhook / invoice.paid también lo hace.)
//
//  SEMANA GRATIS (la app manda prueba:true): "iniciar" NO crea la suscripción, solo un SetupIntent para guardar
//  la tarjeta ($0). "confirmar" con setupIntentId revisa que la tarjeta quedó guardada y crea la suscripción con
//  7 días gratis; al terminar, Stripe cobra solo. Una sola vez por cuenta, y nunca a quien ya tuvo Premium.
//
//  "estado" / "cancelar" / "reanudar": los 3 puntitos de Facturación.
//
// Los datos de la tarjeta nunca pasan por aquí: van directo de la app a Stripe.
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, { apiVersion: "2024-12-18.acacia" });
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: cors });

const VIVAS = ["active", "trialing", "past_due"];
const DIAS_PRUEBA = 7;
const idDe = (x: string | { id: string } | null | undefined) => (typeof x === "string" ? x : x?.id ?? null);
// ¿Le toca la semana gratis? Nunca tuvo Premium: ni en su perfil, ni en Google Play, ni una suscripción que haya arrancado en Stripe
async function lePrueba(userId: string, subs: Stripe.Subscription[]): Promise<boolean> {
  if (subs.some((s) => !["incomplete", "incomplete_expired"].includes(s.status))) return false;
  const { data: p, error } = await sb.from("profiles")
    .select("paid_until, vp_web_pagado_hasta, vp_play_pagado_hasta").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  if (p?.paid_until || p?.vp_web_pagado_hasta || p?.vp_play_pagado_hasta) return false;
  const { count, error: e2 } = await sb.from("vp_play_compras").select("user_id", { count: "exact", head: true }).eq("user_id", userId).eq("test_purchase", false);
  if (e2) throw e2;
  return !count;
}
async function activar(userId: string, sub: Stripe.Subscription) {
  const paidUntil = new Date(sub.current_period_end * 1000 + 2 * 864e5).toISOString();
  const { error } = await sb.from("profiles").update({ paid_until: paidUntil }).eq("user_id", userId);
  if (error) throw error;
  return json({ activo: true, paid_until: paidUntil });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  try {
    const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
    if (!token) return json({ error: "Inicia sesión para pagar." }, 401);
    const { data: { user }, error: authErr } = await sb.auth.getUser(token);
    if (authErr || !user) return json({ error: "Tu sesión expiró. Vuelve a entrar." }, 401);

    const body = await req.json().catch(() => ({}));
    const action = body?.action;
    const priceId = Deno.env.get("STRIPE_PRICE_ID");
    const pk = Deno.env.get("STRIPE_PUBLISHABLE_KEY") || null;
    if (!priceId) return json({ error: "Falta configurar el precio de Premium." }, 500);

    const { data: profile, error: pErr } = await sb.from("profiles")
      .select("stripe_customer_id").eq("user_id", user.id).maybeSingle();
    if (pErr) throw pErr;
    let customerId: string | null = profile?.stripe_customer_id ?? null;

    // ---------------------------------------------------------------
    // Cancelar es al terminar lo pagado (o la semana gratis): no se cobra más y Premium sigue hasta ese día
    if (["estado", "cancelar", "reanudar"].includes(action)) {
      if (!customerId) return json({ hay: false });
      let vivas = (await stripe.subscriptions.list({ customer: customerId, status: "all", limit: 20 })).data.filter((s) => VIVAS.includes(s.status));
      if (action !== "estado") {
        const cancela = action === "cancelar";
        vivas = await Promise.all(vivas.map((s) => s.cancel_at_period_end === cancela ? s : stripe.subscriptions.update(s.id, { cancel_at_period_end: cancela })));
      }
      if (!vivas.length) return json({ hay: false });
      const s = vivas.reduce((a, b) => (b.current_period_end > a.current_period_end ? b : a));
      return json({ hay: true, cancela: vivas.every((x) => x.cancel_at_period_end), prueba: s.status === "trialing", hasta: s.current_period_end });
    }

    if (action === "confirmar" && body?.setupIntentId) {
      const setiId = String(body.setupIntentId);
      if (!/^seti_[A-Za-z0-9]+$/.test(setiId) || !customerId) return json({ error: "Tarjeta no válida." }, 400);
      const si = await stripe.setupIntents.retrieve(setiId);
      if (idDe(si.customer) !== customerId || si.metadata?.supabase_user_id !== user.id || si.metadata?.para !== "prueba") {
        return json({ error: "Esta tarjeta no es de tu cuenta." }, 403);
      }
      const pm = idDe(si.payment_method);
      if (si.status !== "succeeded" || !pm) return json({ activo: false, estado: si.status });
      const subs = (await stripe.subscriptions.list({ customer: customerId, status: "all", limit: 20 })).data;
      const viva = subs.find((s) => ["active", "trialing"].includes(s.status));
      if (viva) return await activar(user.id, viva);                 // ya se había creado (se repitió el aviso)
      if (!(await lePrueba(user.id, subs))) return json({ activo: false, estado: "prueba_usada" });
      const sub = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
        trial_period_days: DIAS_PRUEBA,
        trial_settings: { end_behavior: { missing_payment_method: "cancel" } },
        default_payment_method: pm,
        payment_settings: { payment_method_types: ["card"] },
        metadata: { supabase_user_id: user.id, stripe_customer_id: customerId, origen: "vendoplus_app" },
      }, { idempotencyKey: "prueba_" + setiId });
      if (!VIVAS.includes(sub.status)) return json({ activo: false, estado: sub.status });
      return await activar(user.id, sub);
    }

    if (action === "confirmar") {
      const subId = String(body?.subscriptionId || "");
      if (!/^sub_[A-Za-z0-9]+$/.test(subId) || !customerId) return json({ error: "Pago no válido." }, 400);
      const sub = await stripe.subscriptions.retrieve(subId);
      const subCustomer = typeof sub.customer === "string" ? sub.customer : sub.customer.id;
      if (subCustomer !== customerId || sub.metadata?.supabase_user_id !== user.id) {
        return json({ error: "Este pago no es de tu cuenta." }, 403);
      }
      if (!VIVAS.includes(sub.status)) return json({ activo: false, estado: sub.status });
      const paidUntil = new Date(sub.current_period_end * 1000 + 2 * 864e5).toISOString();
      const { error } = await sb.from("profiles").update({ paid_until: paidUntil }).eq("user_id", user.id);
      if (error) throw error;
      return json({ activo: true, paid_until: paidUntil });
    }

    // ---------------------------------------------------------------
    if (action !== "iniciar") return json({ error: "Acción no válida." }, 400);
    if (!user.email) return json({ error: "Tu cuenta no tiene correo electrónico." }, 400);

    // Cliente de Stripe (el mismo que usaba create-checkout)
    if (customerId) {
      try {
        const c = await stripe.customers.retrieve(customerId);
        if ("deleted" in c && c.deleted) customerId = null;
      } catch { customerId = null; }
    }
    if (!customerId) {
      const c = await stripe.customers.create({ email: user.email, metadata: { supabase_user_id: user.id } });
      customerId = c.id;
      const { error } = await sb.from("profiles").update({ stripe_customer_id: customerId }).eq("user_id", user.id);
      if (error) throw error;
    }

    const subs = await stripe.subscriptions.list({ customer: customerId, status: "all", limit: 20 });
    if (subs.data.some((s) => VIVAS.includes(s.status))) return json({ yaActivo: true });

    if (body?.prueba === true && await lePrueba(user.id, subs.data)) {
      const [precio, si] = await Promise.all([
        stripe.prices.retrieve(priceId),
        stripe.setupIntents.create({
          customer: customerId, payment_method_types: ["card"], usage: "off_session",
          metadata: { supabase_user_id: user.id, para: "prueba" },
        }),
      ]);
      return json({
        prueba: true, dias: DIAS_PRUEBA, clientSecret: si.client_secret, setupIntentId: si.id,
        publishableKey: pk, monto: precio.unit_amount, moneda: precio.currency,
      });
    }

    // Si quedó un intento anterior sin pagar, se reutiliza (no se crean suscripciones de más)
    let sub = subs.data.find((s) => s.status === "incomplete" &&
      s.items.data.some((i) => i.price.id === priceId));
    if (sub) {
      sub = await stripe.subscriptions.retrieve(sub.id, { expand: ["latest_invoice.payment_intent"] });
    } else {
      sub = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
        payment_behavior: "default_incomplete",
        payment_settings: { save_default_payment_method: "on_subscription", payment_method_types: ["card"] },
        metadata: { supabase_user_id: user.id, stripe_customer_id: customerId, origen: "vendoplus_app" },
        expand: ["latest_invoice.payment_intent"],
      });
    }

    const invoice = sub.latest_invoice as Stripe.Invoice | null;
    const pi = invoice?.payment_intent as Stripe.PaymentIntent | null;
    if (!pi?.client_secret) throw new Error("La suscripción no trae un pago pendiente");

    return json({
      clientSecret: pi.client_secret,
      subscriptionId: sub.id,
      publishableKey: pk,
      monto: invoice?.amount_due ?? null,
      moneda: invoice?.currency ?? "mxn",
    });
  } catch (e) {
    console.error("vp-suscripcion", e);
    return json({ error: "No pudimos preparar tu pago. Inténtalo de nuevo." }, 500);
  }
});
