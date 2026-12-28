// Los datos que el negocio llenó en las pantallas de Shop UI para cobrar con tarjeta.
// Pasan por aquí directo a Stripe: NO se guardan en la base ni se escriben en los registros.
import type Stripe from "npm:stripe@17.7.0";

type Texto = Record<string, unknown>;
type Dir = { line1: string; line2?: string; city: string; state: string; postal_code: string; country: string };
type Persona = { nombre: string; apellido: string; dob: { day: number; month: number; year: number }; rfc: string; correo: string; dir: Dir; parte: number };
type Limpio = Persona & {
  tipo: "individual" | "company"; empresa: string; rfcEmpresa: string; empDir: Dir | null; puesto: string; duenos: Persona[];
  tel: string; clabe: string; negocio: string; cargo: string; link: string;
};
export const PUESTOS: Record<string, string> = { dueno: "Dueño", director: "Director general", admin: "Administrador", rep: "Representante legal" };
export class Falta extends Error { constructor(public campo: string, msg: string) { super(msg); } }

// Lo que se manda primero es la clave corta; si Stripe no la acepta, el nombre completo.
export const ESTADOS: Record<string, string> = {
  AGU: "Aguascalientes", BCN: "Baja California", BCS: "Baja California Sur", CAM: "Campeche", CHP: "Chiapas", CHH: "Chihuahua",
  CMX: "Ciudad de México", COA: "Coahuila", COL: "Colima", DUR: "Durango", GUA: "Guanajuato", GRO: "Guerrero", HID: "Hidalgo",
  JAL: "Jalisco", MEX: "Estado de México", MIC: "Michoacán", MOR: "Morelos", NAY: "Nayarit", NLE: "Nuevo León", OAX: "Oaxaca",
  PUE: "Puebla", QUE: "Querétaro", ROO: "Quintana Roo", SLP: "San Luis Potosí", SIN: "Sinaloa", SON: "Sonora", TAB: "Tabasco",
  TAM: "Tamaulipas", TLA: "Tlaxcala", VER: "Veracruz", YUC: "Yucatán", ZAC: "Zacatecas",
};

export function clabeBien(c: string): boolean {
  if (!/^\d{18}$/.test(c)) return false;
  const s = [...c.slice(0, 17)].reduce((a, n, i) => a + (Number(n) * [3, 7, 1][i % 3]) % 10, 0);
  return (10 - (s % 10)) % 10 === Number(c[17]);
}

export function limpia(d: Texto): Limpio {
  const lee = (o: Texto) => (k: string, max = 100) => String(o?.[k] ?? "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
  const pide = (ok: boolean, campo: string, msg: string) => { if (!ok) throw new Falta(campo, msg); };
  const t = lee(d), tipo = t("tipo") as Limpio["tipo"], emp = tipo === "company";
  pide(["individual", "company"].includes(tipo), "tipo", "Elige cómo manejas tu negocio.");
  // El número de la casa es opcional: en México hay direcciones sin número ("S/N") y calles que SON un número ("12")
  const direccion = (o: Texto, p = ""): Dir => {
    const x = lee(o), calle = x(p + "calle"), num = x(p + "num", 20), depto = x(p + "depto", 60), city = x(p + "ciudad", 60), state = x(p + "estado", 3), cp = x(p + "cp").replace(/\D/g, "");
    pide(calle.length > 0, p + "calle", "Escribe la calle.");
    pide(/^\d{5}$/.test(cp), p + "cp", "El código postal lleva 5 números.");
    pide(city.length > 1, p + "ciudad", "Escribe la ciudad.");
    pide(!!ESTADOS[state], p + "estado", "Elige el estado.");
    const sola = /^\d+\s?[A-Za-z]?$/.test(calle), via = sola ? "Calle " + calle : calle;
    return { line1: num ? via + " " + num : sola || !/\d/.test(calle) ? via + " S/N" : via, ...(depto ? { line2: "Int. " + depto } : {}), city, state, postal_code: cp, country: "MX" };
  };
  const persona = (o: Texto): Persona => {
    const x = lee(o), nombre = x("nombre", 60), apellido = x("apellido", 60);
    pide(nombre.length > 1, "nombre", "Escribe el nombre.");
    pide(apellido.length > 1, "apellido", "Escribe los apellidos.");
    const [day, month, year] = ["dia", "mes", "anio"].map((k) => Number(o?.[k])), f = new Date(Date.UTC(year, month - 1, day));
    pide(year > 1900 && f.getUTCDate() === day && f.getUTCMonth() === month - 1, "dia", "Revisa la fecha de nacimiento.");
    pide(Date.UTC(year + 18, month - 1, day) <= Date.now(), "dia", "Tiene que ser mayor de edad.");
    const rfc = x("rfc").toUpperCase().replace(/[^A-ZÑ&0-9]/g, "");
    pide(/^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/.test(rfc), "rfc", "El RFC de una persona lleva 13 caracteres.");
    const correo = x("correo", 120).toLowerCase(); pide(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo), "correo", "Revisa el correo.");
    return { nombre, apellido, dob: { day, month, year }, rfc, correo, dir: direccion(o), parte: Math.min(100, Math.max(0, Number(x("parte", 6)) || 0)) };
  };
  const empresa = t("empresa"), rfcEmpresa = t("rfcEmpresa").toUpperCase().replace(/[^A-ZÑ&0-9]/g, "");
  if (emp) {
    pide(empresa.length > 1, "empresa", "Escribe la razón social.");
    pide(/^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/.test(rfcEmpresa), "rfcEmpresa", "El RFC de la empresa lleva 12 caracteres.");
  }
  const negocio = t("negocio", 80);
  // Como sale en el estado de cuenta de quien paga: 5 a 22 letras, sin acentos
  const cargo = (t("cargo", 40) || negocio).normalize("NFD").replace(/[^A-Za-z0-9 .&-]/g, "").trim().slice(0, 22).trim();
  const yo = persona(d), tel = t("tel").replace(/\D/g, "").slice(-10); pide(tel.length === 10, "tel", "El teléfono lleva 10 dígitos.");
  const empDir = emp ? direccion(d, "e_") : null;
  const duenos = emp && Array.isArray(d.duenos) ? (d.duenos as Texto[]).slice(0, 4).map(persona) : [];
  pide(duenos.reduce((a, x) => a + x.parte, yo.parte) <= 100, "parte", "Entre todos no pueden pasar de 100%.");
  const clabe = t("clabe").replace(/\D/g, ""); pide(clabeBien(clabe), "clabe", "Revisa tu CLABE: son 18 números.");
  const link = t("link", 300);
  return { ...yo, tipo, empresa, rfcEmpresa, empDir, puesto: PUESTOS[t("puesto")] ? t("puesto") : "rep", duenos, tel: "+52" + tel, clabe, negocio, cargo, link: /^https:\/\/vendoplusoficial\.com\//.test(link) ? link : "" };
}

export function parametros(l: Limpio, uid: string, veces: number): Stripe.AccountCreateParams {
  const persona = l.tipo === "individual";
  return {
    country: "MX", email: l.correo, business_type: l.tipo,
    controller: {
      stripe_dashboard: { type: "full" }, fees: { payer: "account" },
      losses: { payments: "stripe" }, requirement_collection: "stripe",      // nada de esto le cuesta a la plataforma
    },
    ...(persona
      ? { individual: { first_name: l.nombre, last_name: l.apellido, dob: l.dob, id_number: l.rfc, email: l.correo, phone: l.tel, address: l.dir } }
      : { company: { name: l.empresa, tax_id: l.rfcEmpresa, phone: l.tel, address: l.empDir! } }),
    business_profile: {
      ...(l.negocio ? { name: l.negocio } : {}), mcc: "5812", support_phone: l.tel, support_email: l.correo, ...(l.link ? { url: l.link } : {}),
      product_description: "Venta de comida y bebidas. Los clientes hacen y pagan su pedido en el menú digital del negocio.",
    },
    ...(l.cargo.length >= 5 && /[A-Za-z]/.test(l.cargo) ? { settings: { payments: { statement_descriptor: l.cargo } } } : {}),
    metadata: { supabase_user_id: uid, origen: "vendoplus_menu", vp_datos: "1", vp_n: String(veces) },
  };
}

// Qué casilla de la app corregir según lo que Stripe no aceptó
const CASILLA: [RegExp, string, string][] = [
  [/statement_descriptor/, "cargo", "Stripe no aceptó ese nombre para el estado de cuenta. Prueba con otro."],
  [/company\[address\].*postal_code/, "e_cp", "Revisa el código postal de la empresa."],
  [/company\[address\].*line1/, "e_calle", "Revisa la calle de la empresa."],
  [/company\[address\].*city/, "e_ciudad", "Revisa la ciudad de la empresa."],
  [/tax_id/, "rfcEmpresa", "Stripe no aceptó el RFC de la empresa. Revísalo."],
  [/id_number/, "rfc", "Stripe no aceptó tu RFC. Revísalo."],
  [/external_account|bank_account/, "clabe", "Stripe no aceptó tu CLABE. Revísala."],
  [/\[?dob/, "dia", "Revisa tu fecha de nacimiento."],
  [/postal_code/, "cp", "Revisa tu código postal."],
  [/line1/, "calle", "Revisa tu calle."],
  [/city/, "ciudad", "Revisa tu ciudad."],
  [/(individual|company)\[phone/, "tel", "Stripe no aceptó tu teléfono. Revísalo."],
  [/email/, "correo", "Stripe no aceptó tu correo. Revísalo."],
  [/first_name/, "nombre", "Revisa tu nombre."], [/last_name/, "apellido", "Revisa tu apellido."],
  [/company\[name/, "empresa", "Revisa la razón social."],
];
const quita = (o: Texto, ruta: string[]): boolean => {
  const [k, ...r] = ruta; if (!o || typeof o !== "object" || !(k in o)) return false;
  if (r.length && typeof o[k] === "object" && quita(o[k] as Texto, r)) return true;
  delete o[k]; return true;
};

/** La CLABE se cambia por una clave de Stripe: Stripe la revisa aquí y el número ya no viaja con lo demás. */
export async function banco(stripe: Stripe, l: Limpio, insiste: boolean): Promise<string | undefined> {
  const persona = l.tipo === "individual";
  try {
    return (await stripe.tokens.create({ bank_account: {
      country: "MX", currency: "mxn", account_number: l.clabe,
      account_holder_name: persona ? l.nombre + " " + l.apellido : l.empresa, account_holder_type: persona ? "individual" : "company",
    } })).id;
  } catch (e) {
    const err = e as { type?: string; param?: string; code?: string };
    if (err?.type !== "StripeInvalidRequestError") throw e;
    console.log("datos: Stripe no aceptó el banco", err.param || "", err.code || "");
    if (!insiste) throw new Falta("clabe", "Stripe no aceptó tu CLABE. Revísala.");
    return undefined;      // Stripe la pregunta al final
  }
}

/** Crea la cuenta con todo lleno. Si Stripe no acepta un dato: la primera vez se le dice a la persona cuál;
    si insiste (o no es un dato suyo) se manda sin ese y Stripe lo pregunta al final. */
export async function crear(stripe: Stripe, p: Stripe.AccountCreateParams, insiste: boolean, llave: string): Promise<Stripe.Account> {
  const o = p as unknown as Texto;
  for (let i = 0; i < 12; i++) {
    try { return await stripe.accounts.create(p, { idempotencyKey: llave + "-" + i }); }
    catch (e) {
      const err = e as { type?: string; param?: string; code?: string };
      if (err?.type !== "StripeInvalidRequestError") throw e;
      const param = String(err.param || ""), ruta = param.split(/[\[\]]+/).filter(Boolean);
      console.log("datos: Stripe no aceptó", param, err.code || "");
      if (ruta[2] === "state") {
        const dir = ((o[ruta[0]] as Texto)?.address) as Texto | undefined, largo = ESTADOS[String(dir?.state)];
        if (dir && largo) { dir.state = largo; continue; }
      }
      const c = CASILLA.find((x) => x[0].test(param));
      if (c && !insiste) throw new Falta(c[1], c[2]);
      if (["country", "controller", "metadata"].includes(ruta[0])) throw e;
      if (ruta.length && quita(o, ruta)) continue;
      const suelto = ["settings", "business_profile", "external_account", "individual", "company"].find((k) => k in o);
      if (!suelto) throw e;
      delete o[suelto];
    }
  }
  throw new Error("Stripe no aceptó los datos");
}

/** Empresa: quién la representa y sus dueños de 25% o más, para que Stripe no los pregunte. Si no acepta un dato
    se manda sin ese; lo que quede pendiente lo pide Stripe. Nunca detiene la cuenta. */
export async function personas(stripe: Stripe, id: string, l: Limpio): Promise<void> {
  const manda = async (p: Persona, mas: Texto) => {
    const o: Texto = { first_name: p.nombre, last_name: p.apellido, dob: p.dob, id_number: p.rfc, email: p.correo, address: { ...p.dir }, ...mas };
    for (let i = 0; i < 6; i++) {
      try { await stripe.accounts.createPerson(id, o as Stripe.AccountCreatePersonParams); return true; }
      catch (e) {
        const err = e as { type?: string; param?: string }, ruta = String(err?.param || "").split(/[\[\]]+/).filter(Boolean), dir = o.address as Texto | undefined;
        console.log("datos: persona", err?.param || err?.type || "");
        if (err?.type !== "StripeInvalidRequestError") return false;
        if (ruta[1] === "state" && dir && ESTADOS[String(dir.state)]) { dir.state = ESTADOS[String(dir.state)]; continue; }
        if (!ruta.length || !quita(o, ruta)) return false;
      }
    }
    return false;
  };
  const dueno = (p: Persona) => p.parte >= 25 ? { owner: true, percent_ownership: p.parte } : {}, manda1 = l.puesto !== "rep";
  let bien = await manda(l, { phone: l.tel, relationship: { representative: true, title: PUESTOS[l.puesto], ...(manda1 ? { executive: true } : {}), ...dueno(l) } });
  for (const p of l.duenos) bien = await manda(p, { relationship: { ...dueno(p) } }) && bien;
  if (bien) try { await stripe.accounts.update(id, { company: { owners_provided: true, ...(manda1 ? { executives_provided: true } : {}) } }); }
    catch (e) { console.log("datos: dueños", (e as { param?: string })?.param || ""); }
}
