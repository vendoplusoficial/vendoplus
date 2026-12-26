// vp-borrar-cuenta · Borra PARA SIEMPRE la cuenta de quien la llama (y solo esa).
//
//  · El usuario sale SIEMPRE de su sesión (token), nunca de lo que mande la app.
//  · Hay que mandar { confirmar: "ELIMINAR" }.
//  · Orden: 1) revisa si algo lo impide  2) cancela la membresía (Stripe y Google Play)
//    3) borra al usuario (todas sus tablas se van solas, ON DELETE CASCADE)  4) borra sus fotos.
//    Si no se puede cancelar la membresía NO se borra nada: así nadie se queda pagando sin cuenta.
//  · No toca la cuenta de Stripe DEL NEGOCIO (la de los pagos de su tienda): es suya y entra a su panel.
//  · Promotores, administradores y negocios con comisiones de un promotor se borran a mano:
//    la cascada se llevaría comisiones que se le deben a otra persona.
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};
const json = (b: unknown, status = 200) => Response.json(b, { status, headers: cors });
const fail = (status: number, error: string, message: string) => json({ ok: false, error, message }, status);
const SOPORTE = "soporte.vendoplus@gmail.com";

// ---------------------------------------------------------------- Stripe (Premium)
const TERMINADAS = ["canceled", "incomplete_expired"];
async function cancelarStripe(userId: string, customerId: string | null) {
  const key = (Deno.env.get("STRIPE_SECRET_KEY") ?? "").trim();
  if (!key) {
    if (customerId) throw new Error("Falta STRIPE_SECRET_KEY");
    return;
  }
  const stripe = new Stripe(key, { apiVersion: "2024-12-18.acacia" });
  const clientes = new Set<string>(customerId ? [customerId] : []);
  // Por si se le creó más de un cliente (solo los que llevan SU id)
  const otros = await stripe.customers.search({ query: `metadata['supabase_user_id']:'${userId}'`, limit: 20 });
  otros.data.forEach((c) => clientes.add(c.id));
  for (const customer of clientes) {
    try {
      for await (const s of stripe.subscriptions.list({ customer, status: "all", limit: 100 })) {
        const dueno = s.metadata?.supabase_user_id;
        if (TERMINADAS.includes(s.status) || (dueno && dueno !== userId)) continue;
        await stripe.subscriptions.cancel(s.id);
      }
    } catch (e) {
      const err = e as { code?: string; param?: string };
      if (err?.code === "resource_missing" && err?.param === "customer") continue;   // ese cliente ya no existe en Stripe
      throw e;
    }
  }
}

// ---------------------------------------------------------------- Google Play (Premium desde Android)
const PAQUETE = Deno.env.get("VP_PLAY_PAQUETE") ?? "com.vendoplusoficial.vendoplus";
function b64url(d: Uint8Array | string): string {
  const b = typeof d === "string" ? new TextEncoder().encode(d) : d;
  let s = "";
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function googleToken(): Promise<string> {
  const sa = JSON.parse(Deno.env.get("VP_GOOGLE_CUENTA_SERVICIO") ?? "null");
  if (!sa) throw new Error("Falta VP_GOOGLE_CUENTA_SERVICIO");
  const aud = sa.token_uri || "https://oauth2.googleapis.com/token", now = Math.floor(Date.now() / 1000);
  const base = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." + b64url(JSON.stringify({
    iss: sa.client_email, scope: "https://www.googleapis.com/auth/androidpublisher", aud, iat: now, exp: now + 3600,
  }));
  const der = Uint8Array.from(atob(String(sa.private_key).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(base)));
  const r = await fetch(aud, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: base + "." + b64url(sig) }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error("Google no aceptó la cuenta de servicio");
  return j.access_token;
}
async function cancelarPlay(userId: string) {
  const { data, error } = await sb.from("vp_play_compras").select("purchase_token, product_id").eq("user_id", userId).eq("auto_renewing", true);
  if (error) throw error;
  if (!data?.length) return;
  const token = await googleToken();
  for (const c of data) {
    const r = await fetch(
      `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodeURIComponent(PAQUETE)}/purchases/subscriptions/${encodeURIComponent(c.product_id)}/tokens/${encodeURIComponent(c.purchase_token)}:cancel`,
      { method: "POST", headers: { Authorization: "Bearer " + token } },
    );
    if (!r.ok && r.status !== 404 && r.status !== 410) throw new Error("Google Play respondió " + r.status);
  }
}

// ---------------------------------------------------------------- Fotos (fotos/<id del usuario>/…)
async function borrarFotos(userId: string) {
  const fotos = sb.storage.from("fotos");
  for (let i = 0; i < 100; i++) {
    const { data, error } = await fotos.list(userId, { limit: 100 });
    if (error) throw error;
    if (!data?.length) return;
    const { data: ya, error: e2 } = await fotos.remove(data.map((f) => `${userId}/${f.name}`));
    if (e2) throw e2;
    if (!ya?.length) throw new Error("No se pudieron borrar las fotos");
  }
}

async function hay(tabla: string, columna: string, valor: string): Promise<boolean> {
  const { count, error } = await sb.from(tabla).select(columna, { count: "exact", head: true }).eq(columna, valor);
  if (error) throw error;
  return (count ?? 0) > 0;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return fail(405, "method", "Método no permitido");
  try {
    const jwt = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
    if (!jwt) return fail(401, "sesion", "Inicia sesión de nuevo.");
    const { data: { user }, error: aErr } = await sb.auth.getUser(jwt);
    if (aErr || !user) return fail(401, "sesion", "Tu sesión expiró. Vuelve a entrar.");
    const body = await req.json().catch(() => ({}));
    if (body?.confirmar !== "ELIMINAR") return fail(400, "confirmar", "Falta confirmar que quieres eliminar tu cuenta.");
    const id = user.id;

    // 1) ¿Algo lo impide?
    const especial = await hay("referral_promoters", "id", id) || await hay("referral_earnings", "client_user_id", id) ||
      (!!user.email && await hay("referral_admins", "email_norm", user.email.trim().toLowerCase()));
    if (especial) return fail(409, "soporte", `Tu cuenta tiene comisiones o permisos que hay que cerrar primero. Escríbenos a ${SOPORTE} y la eliminamos.`);

    // 2) Que no le sigan cobrando
    const { data: perfil, error: pErr } = await sb.from("profiles").select("stripe_customer_id").eq("user_id", id).maybeSingle();
    if (pErr) throw pErr;
    try {
      await cancelarStripe(id, perfil?.stripe_customer_id ?? null);
      await cancelarPlay(id);
    } catch (e) {
      console.error("cancelar membresía", id, (e as Error)?.message);
      return fail(502, "membresia", "No pudimos cancelar tu membresía, así que no borramos nada. Inténtalo otra vez en unos minutos.");
    }

    // 3) La cuenta y todo lo suyo
    const { error: dErr } = await sb.auth.admin.deleteUser(id);
    if (dErr) throw dErr;

    // 4) Lo que no se va solo. La cuenta ya no existe: si algo falla se anota, no se le dice que falló.
    const { error: lErr } = await sb.from("vp_lealtad_reclamos").delete().eq("user_id", id);
    if (lErr) console.error("reclamos sin borrar", id, lErr.message);
    try { await borrarFotos(id); } catch (e) { console.error("fotos sin borrar", id, (e as Error)?.message); }
    return json({ ok: true });
  } catch (e) {
    console.error("vp-borrar-cuenta", (e as Error)?.message || e);
    return fail(500, "error", "No pudimos eliminar tu cuenta. Inténtalo otra vez.");
  }
});
