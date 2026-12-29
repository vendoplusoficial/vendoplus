/* =========================================================================
   EatShop · Términos y Condiciones y Aviso de Privacidad por país (legal.html, se abre en otra pestaña).
   Claro como los términos de Shop, con el azul de EatShop, y textos de MENÚS DIGITALES (26 dic 2026, lo pidió el usuario). México y España en
   español; los demás países en inglés con su ley y su autoridad de datos.
   ========================================================================= */
(function(){
  'use strict';

  const ACT = '2026-12-30';
  const CORREO = 'contacto.eatshop@gmail.com';
  /* Si el usuario da su razón social y domicilio, se ponen aquí y salen en los dos documentos. */
  const EMPRESA = { razon:'', domicilio:'' };

  /* ---------- Ley y autoridad de cada país ---------- */
  const UE = (auth) => ({ lang:'en', kind:'eu', law:'the EU General Data Protection Regulation (Regulation (EU) 2016/679, “GDPR”) and the national data protection laws that complement it', auth, plazo:'one month (extendable by two further months where necessary, in which case we will tell you)' });
  const P = {
    MX:{ lang:'es', kind:'mx', law:'la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su Reglamento', auth:'la Secretaría Anticorrupción y Buen Gobierno', plazo:'20 días hábiles', consumo:'la Ley Federal de Protección al Consumidor y ante la Procuraduría Federal del Consumidor (PROFECO)', foro:'los tribunales competentes de la Ciudad de México', fiscal:'el Servicio de Administración Tributaria (SAT), incluida la emisión de Comprobantes Fiscales Digitales por Internet (CFDI)' },
    ES:{ lang:'es', kind:'eu', law:'el Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD)', auth:'la Agencia Española de Protección de Datos (AEPD)', plazo:'un mes (ampliable dos meses más cuando sea necesario, en cuyo caso te avisaremos)', consumo:'el Real Decreto Legislativo 1/2007, Ley General para la Defensa de los Consumidores y Usuarios', foro:'los juzgados y tribunales de España que correspondan conforme a la ley', fiscal:'la Agencia Estatal de Administración Tributaria (AEAT), incluidas las obligaciones de facturación' },
    US:{ lang:'en', kind:'us', law:'applicable U.S. federal and state privacy laws, including, where applicable, the California Consumer Privacy Act as amended by the California Privacy Rights Act (“CCPA”)', auth:'the Federal Trade Commission or the Attorney General of your state', plazo:'45 days (extendable once by 45 more days where permitted, in which case we will tell you)' },
    CA:{ lang:'en', kind:'gen', law:'the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable provincial privacy laws', auth:'the Office of the Privacy Commissioner of Canada or your provincial privacy commissioner', plazo:'30 days' },
    BR:{ lang:'en', kind:'gen', law:'the Brazilian General Data Protection Law (Lei Geral de Proteção de Dados Pessoais, Law No. 13,709/2018, “LGPD”)', auth:'the National Data Protection Authority (Autoridade Nacional de Proteção de Dados, ANPD)', plazo:'15 days' },
    PT:UE('the National Data Protection Commission (Comissão Nacional de Proteção de Dados, CNPD)'),
    FR:UE('the Commission Nationale de l’Informatique et des Libertés (CNIL)'),
    DE:UE('the competent German data protection supervisory authority of your federal state or the Federal Commissioner for Data Protection and Freedom of Information (BfDI)'),
    IT:UE('the Garante per la protezione dei dati personali'),
    NL:UE('the Dutch Data Protection Authority (Autoriteit Persoonsgegevens)'),
    BE:UE('the Belgian Data Protection Authority (Autorité de protection des données / Gegevensbeschermingsautoriteit)'),
    AT:UE('the Austrian Data Protection Authority (Datenschutzbehörde)'),
    IE:UE('the Data Protection Commission (DPC)'),
    LU:UE('the National Commission for Data Protection (Commission nationale pour la protection des données, CNPD)'),
    DK:UE('the Danish Data Protection Agency (Datatilsynet)'),
    SE:UE('the Swedish Authority for Privacy Protection (Integritetsskyddsmyndigheten, IMY)'),
    FI:UE('the Office of the Data Protection Ombudsman (Tietosuojavaltuutetun toimisto)'),
    PL:UE('the President of the Personal Data Protection Office (Urząd Ochrony Danych Osobowych, UODO)'),
    CZ:UE('the Office for Personal Data Protection (Úřad pro ochranu osobních údajů, ÚOOÚ)'),
    SK:UE('the Office for Personal Data Protection of the Slovak Republic (Úrad na ochranu osobných údajov)'),
    SI:UE('the Information Commissioner of the Republic of Slovenia (Informacijski pooblaščenec)'),
    HR:UE('the Croatian Personal Data Protection Agency (Agencija za zaštitu osobnih podataka, AZOP)'),
    HU:UE('the Hungarian National Authority for Data Protection and Freedom of Information (NAIH)'),
    RO:UE('the National Supervisory Authority for Personal Data Processing (ANSPDCP)'),
    BG:UE('the Commission for Personal Data Protection (Комисия за защита на личните данни)'),
    GR:UE('the Hellenic Data Protection Authority (HDPA)'),
    CY:UE('the Commissioner for Personal Data Protection of the Republic of Cyprus'),
    MT:UE('the Information and Data Protection Commissioner (IDPC)'),
    EE:UE('the Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon)'),
    LV:UE('the Data State Inspectorate of Latvia (Datu valsts inspekcija)'),
    LT:UE('the State Data Protection Inspectorate of Lithuania (Valstybinė duomenų apsaugos inspekcija)'),
    NO:{ lang:'en', kind:'eu', law:'the GDPR as incorporated into the EEA Agreement and the Norwegian Personal Data Act (personopplysningsloven)', auth:'the Norwegian Data Protection Authority (Datatilsynet)', plazo:'one month' },
    LI:{ lang:'en', kind:'eu', law:'the GDPR as incorporated into the EEA Agreement and the Liechtenstein Data Protection Act (Datenschutzgesetz)', auth:'the Data Protection Authority of Liechtenstein (Datenschutzstelle)', plazo:'one month' },
    CH:{ lang:'en', kind:'eu', law:'the Swiss Federal Act on Data Protection (FADP) and its Ordinance (and the GDPR where it applies)', auth:'the Federal Data Protection and Information Commissioner (FDPIC)', plazo:'30 days' },
    GB:{ lang:'en', kind:'eu', law:'the UK General Data Protection Regulation (“UK GDPR”) and the Data Protection Act 2018', auth:'the Information Commissioner’s Office (ICO)', plazo:'one month' },
    GI:{ lang:'en', kind:'eu', law:'the Gibraltar General Data Protection Regulation and the Data Protection Act 2004', auth:'the Gibraltar Regulatory Authority (Information Commissioner)', plazo:'one month' },
    AU:{ lang:'en', kind:'gen', law:'the Privacy Act 1988 (Cth) and the Australian Privacy Principles', auth:'the Office of the Australian Information Commissioner (OAIC)', plazo:'30 days' },
    NZ:{ lang:'en', kind:'gen', law:'the Privacy Act 2020 and its Information Privacy Principles', auth:'the Office of the Privacy Commissioner', plazo:'20 working days' },
    JP:{ lang:'en', kind:'gen', law:'the Act on the Protection of Personal Information (APPI)', auth:'the Personal Information Protection Commission (PPC)', plazo:'the period required by law, and without delay' },
    SG:{ lang:'en', kind:'gen', law:'the Personal Data Protection Act 2012 (PDPA)', auth:'the Personal Data Protection Commission (PDPC)', plazo:'30 days' },
    HK:{ lang:'en', kind:'gen', law:'the Personal Data (Privacy) Ordinance (Cap. 486)', auth:'the Office of the Privacy Commissioner for Personal Data (PCPD)', plazo:'40 days' },
    MY:{ lang:'en', kind:'gen', law:'the Personal Data Protection Act 2010 (PDPA)', auth:'the Personal Data Protection Department (Jabatan Perlindungan Data Peribadi, JPDP)', plazo:'21 days' },
    TH:{ lang:'en', kind:'gen', law:'the Personal Data Protection Act B.E. 2562 (2019) (PDPA)', auth:'the Personal Data Protection Committee (PDPC)', plazo:'30 days' },
    AE:{ lang:'en', kind:'gen', law:'Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL)', auth:'the UAE Data Office', plazo:'the period required by law' }
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const nombrePais = (cc, lang) => { try{ return new Intl.DisplayNames([lang], { type:'region' }).of(cc) || cc; }catch(e){ return cc; } };
  const sec = (n, t, body) => `<section><h2>${n}. ${t}</h2>${body}</section>`;
  const ul = arr => `<ul>${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const mail = `<a href="mailto:${CORREO}">${CORREO}</a>`;

  /* ===================== ESPAÑOL (México y España) ===================== */
  function empresaES(){
    return `<p>EatShop (llamado EatShop Panel en la aplicación para negocios)${EMPRESA.razon ? ` (${esc(EMPRESA.razon)})` : ''}, en adelante “EatShop” o “nosotros”${EMPRESA.domicilio ? `, con domicilio en ${esc(EMPRESA.domicilio)}` : ''}, es el responsable del servicio y puede ser contactado en ${mail}.</p>`;
  }
  function terminosES(c, pais){
    const mx = c.kind === 'mx';
    const precio = mx ? `$${(window.TRIAL_PRECIO || 249)} MXN al mes (IVA incluido), o el que se muestre en la app antes de contratar` : 'el que se muestre en la app antes de contratar, con los impuestos aplicables';
    return [
      `<p>Estos Términos y Condiciones (los “Términos”) regulan el acceso y uso de la aplicación, el sitio web y los servicios de EatShop (el “Servicio”) por parte de los negocios de comida y sus usuarios en ${esc(pais)}. Léelos con atención: al crear tu cuenta o usar el Servicio, aceptas estos Términos y nuestro Aviso de Privacidad. Si no estás de acuerdo, no uses el Servicio.</p>`,
      sec(1, 'Identidad del prestador', empresaES()),
      sec(2, 'Qué es EatShop', `<p>EatShop es una aplicación para crear <b>menús digitales</b> de restaurantes, cafeterías, taquerías y otros negocios de comida. Te permite, entre otras funciones: elegir un diseño para tu menú, agregar tus productos con fotos, precios, extras y promociones, activar tu Tienda digital, compartirla con un enlace, recibir los pedidos de tus clientes, consultar tu historial y tus estadísticas y, opcionalmente, cobrar con tarjeta a través de Stripe. Algunas funciones usan inteligencia artificial.</p><p>La versión para computadora puede incluir otras herramientas para administrar tu negocio, como registrar ventas en tu local, caja, clientes y empleados. Las funciones disponibles pueden variar según tu dispositivo y tu plan.</p><p>EatShop es una herramienta. No vende alimentos, no prepara ni entrega pedidos y no es parte de la relación entre tu negocio y tus clientes.</p>`),
      sec(3, 'Registro y cuenta', ul([
        'Para crear tu cuenta necesitas un correo electrónico y una contraseña, o entrar con Google o Facebook cuando esas opciones estén disponibles. Para activar tu Tienda digital te pediremos además los datos de tu negocio, como nombre, dirección y número de WhatsApp. Todos deben ser verdaderos, completos y estar actualizados.',
        'Debes ser mayor de 18 años y tener capacidad legal para obligarte en nombre del negocio que registras.',
        'Si te registras con un número de teléfono, ese número solo puede estar en una cuenta. No le enviamos códigos; lo usamos para identificar al negocio y contactarte si es necesario.',
        'Si te registras con tu correo, lo confirmas con un código que te enviamos. Eres responsable de mantener la confidencialidad de tu contraseña, de las contraseñas o NIP de tus usuarios y de toda actividad que ocurra en tu cuenta. Avísanos de inmediato a ' + mail + ' si sospechas un uso no autorizado.',
        'Si agregas empleados a tu cuenta, cada uno puede tener sus propios permisos. Tú eres responsable de quién tiene acceso a tu cuenta y de lo que hagan dentro de ella.'
      ])),
      sec(4, 'Planes, Premium y pagos', ul([
        'El plan Básico es gratuito y no requiere tarjeta: puedes preparar tu tienda, agregar personal y registrar ventas sin límite desde el celular. En computadora y tablet incluye hasta 300 ventas completadas al mes; al llegar al límite puedes seguir vendiendo ese mismo día y, desde el día siguiente, los cobros nuevos se pausan hasta el siguiente mes o hasta que actives Premium.',
        `Premium es una suscripción mensual con precio de ${precio}. Desbloquea, entre otras funciones, activar la Tienda digital, ventas ilimitadas en todos tus equipos, los escaneos de tu carta con IA sin límite y todas las estadísticas.`,
        'Si nunca has tenido Premium, puede ofrecerte una semana gratis. Para empezarla registras tu tarjeta y ese día no se te cobra; al terminar los 7 días se cobra solo el primer mes, a menos que canceles antes. Es una sola vez por cuenta.',
        'La suscripción se cobra por adelantado y se renueva automáticamente cada mes con el mismo método de pago, hasta que la canceles. Los pagos se procesan por Stripe o por la tienda de aplicaciones desde la que contrataste (Google Play o App Store), con sus propias condiciones.',
        `Puedes cancelar cuando quieras desde Facturación en la app o escribiéndonos a ${CORREO} (si contrataste en Google Play o App Store, desde esa tienda); la cancelación surte efecto al terminar el periodo ya pagado. Salvo que la ley aplicable disponga otra cosa, no hacemos reembolsos por periodos parciales.`,
        'Si un cobro falla o cancelas, tu cuenta no se borra ni se pausa: solo se apagan las funciones Premium y todos tus datos se conservan.',
        'Podemos cambiar los precios. Te avisaremos con al menos 30 días de anticipación y el nuevo precio aplicará a partir de la siguiente renovación; si no estás de acuerdo, puedes cancelar antes.'
      ])),
      sec(5, 'Cobros a tus clientes con tarjeta (Stripe)', `<p>Si activas los cobros con tarjeta, tu negocio crea y conecta su propia cuenta con Stripe. Stripe es quien procesa los pagos; EatShop no recibe, guarda ni administra los datos de las tarjetas ni el dinero de tus ventas. Al conectarte aceptas el Acuerdo de Servicios de Stripe y sus condiciones, incluidas sus comisiones. Tu negocio es responsable de las devoluciones, contracargos, disputas, impuestos y obligaciones que deriven de esos cobros.</p>`),
      sec(6, 'Tu menú digital, diseños y pedidos', `<p>Los diseños de menú que ofrece EatShop son nuestros o de quienes nos dan licencia: puedes usarlos para mostrar tu menú dentro del Servicio mientras tengas tu cuenta, pero no copiarlos, revenderlos ni usarlos fuera de él. Podemos agregar, cambiar o retirar diseños. Al activar tu Tienda digital, tu menú queda público para cualquier persona que tenga el enlace.</p><p>La Tienda digital te permite publicar tu menú y recibir pedidos de tus clientes. Tu negocio es el único responsable de la información que publica (productos, fotos, precios, promociones, alérgenos, horarios y zonas de entrega), de la preparación, calidad, higiene e inocuidad de los alimentos, de la entrega, de contar con los permisos y licencias que exija la autoridad (incluidas las sanitarias) y de atender a sus clientes. Los precios y promociones que publiques son una oferta de tu negocio, no de EatShop.</p>`),
      sec(7, 'Uso permitido', `<p>Te comprometes a usar el Servicio solo para tu negocio de comida y de forma lícita. Queda prohibido:</p>` + ul([
        'Usarlo para actividades ilegales, fraudulentas o para vender productos prohibidos o sin los permisos necesarios.',
        'Registrar datos falsos, suplantar a otra persona o negocio, o usar un número de teléfono o correo que no te pertenezca.',
        'Intentar acceder a cuentas, datos o sistemas que no son tuyos, vulnerar la seguridad, hacer ingeniería inversa o interferir con el funcionamiento del Servicio.',
        'Usar robots, extracción automática de datos o cualquier medio para sobrecargar o copiar el Servicio.',
        'Publicar contenido ofensivo, engañoso, que infrinja derechos de terceros o que contenga software malicioso.',
        'Revender, sublicenciar o poner el Servicio a disposición de terceros sin nuestra autorización por escrito.'
      ])),
      sec(8, 'Tu contenido', `<p>La información, fotos, productos, precios y demás contenido que subes (el “Contenido”) es tuyo. Nos das una licencia limitada, no exclusiva, gratuita y mundial para alojarlo, copiarlo, procesarlo y mostrarlo únicamente para prestarte el Servicio (por ejemplo, para publicarlo en tu Tienda digital). Declaras que tienes derecho a usar ese Contenido y que no infringe derechos de terceros. Esta licencia termina cuando borras el Contenido o tu cuenta, salvo copias de respaldo que se eliminan en los plazos del Aviso de Privacidad.</p>`),
      sec(9, 'Datos de tus clientes y empleados', `<p>Cuando capturas en EatShop datos de tus clientes (por ejemplo, nombre, teléfono o dirección de entrega) o de tus empleados, tu negocio es el responsable de esos datos y nosotros solo los tratamos por tu cuenta para prestarte el Servicio. Te corresponde informarles, obtener su consentimiento cuando la ley lo exija y atender sus solicitudes. No captures datos sensibles que no sean necesarios.</p>`),
      sec(10, 'Funciones con inteligencia artificial', `<p>Algunas funciones (como el escáner de carta) usan modelos de inteligencia artificial de terceros. Los resultados pueden contener errores u omisiones: revísalos antes de usarlos. Tú decides qué guardar y eres responsable de la información que publicas o usas a partir de ellos.</p>`),
      sec(11, 'Obligaciones fiscales', `<p>EatShop te ayuda a recibir pedidos y a consultar tus ventas, pero no sustituye tu contabilidad ni tus obligaciones fiscales. Los tickets que genera la app no son comprobantes fiscales. Tu negocio es responsable de cumplir con ${c.fiscal}, y de declarar y pagar los impuestos que le correspondan.</p>`),
      sec(12, 'Propiedad intelectual', `<p>El Servicio, su software, diseños de menú, logotipos, marcas, textos e ilustraciones son propiedad de EatShop o de sus licenciantes y están protegidos por las leyes de propiedad intelectual. Te damos una licencia personal, limitada, revocable, no exclusiva e intransferible para usar el Servicio conforme a estos Términos. No adquieres ningún otro derecho.</p>`),
      sec(13, 'Disponibilidad, respaldos y cambios', `<p>Trabajamos para que el Servicio esté disponible en todo momento y funcione aun sin internet en las funciones que lo permiten, pero puede haber interrupciones por mantenimiento, actualizaciones o fallas de terceros (internet, proveedores de nube, tiendas de apps o Stripe). Podemos mejorar, modificar o retirar funciones; si retiramos una función esencial de Premium que ya pagaste, te avisaremos con anticipación. Te recomendamos conservar tus propios respaldos de la información importante.</p>`),
      sec(14, 'Limitación de responsabilidad', `<p>En la máxima medida permitida por la ley, el Servicio se ofrece “tal cual” y “según disponibilidad”. EatShop no será responsable por daños indirectos, lucro cesante, pérdida de ventas o de datos, ni por actos de terceros (incluidos tus empleados, tus clientes, Stripe, las tiendas de apps y los proveedores de internet). Nuestra responsabilidad total frente a ti por cualquier reclamación relacionada con el Servicio no excederá el monto que nos hayas pagado en los 12 meses anteriores al hecho que la origine. Nada en estos Términos limita los derechos que la ley te otorga y que no pueden renunciarse${c.consumo ? `, incluidos los que te reconoce ${c.consumo}` : ''}.</p>`),
      sec(15, 'Indemnización', `<p>Te comprometes a sacar en paz y a salvo a EatShop de cualquier reclamación de terceros (incluidas autoridades y tus clientes) que derive de tu negocio, de tu Contenido, de los productos que vendes o del incumplimiento de estos Términos o de la ley.</p>`),
      sec(16, 'Suspensión y cancelación', `<p>Puedes dejar de usar el Servicio y pedir que eliminemos tu cuenta en cualquier momento desde la app o escribiendo a ${mail}. Podemos suspender o cancelar tu cuenta, con aviso cuando sea posible, si incumples estos Términos, si hay indicios de fraude o uso ilícito, o si lo exige una autoridad. Al cancelarse la cuenta, tus datos se tratan como indica el Aviso de Privacidad.</p>`),
      sec(17, 'Cambios a estos Términos', `<p>Podemos actualizar estos Términos. La versión vigente siempre estará disponible en la app con su fecha de actualización. Si el cambio es importante, te avisaremos en la app o por correo con anticipación razonable. Si sigues usando el Servicio después de la fecha de entrada en vigor, se entiende que aceptas los nuevos Términos.</p>`),
      sec(18, 'Ley aplicable y jurisdicción', `<p>Estos Términos se rigen por las leyes de ${esc(pais)}. Para cualquier controversia, las partes se someten a ${c.foro}, renunciando a cualquier otro fuero que pudiera corresponderles, salvo que la ley aplicable a los consumidores disponga otra cosa. Antes de acudir a tribunales, te invitamos a escribirnos para buscar una solución.</p>`),
      sec(19, 'Contacto', `<p>Para dudas sobre estos Términos escríbenos a ${mail}.</p>`)
    ].join('');
  }
  function privacidadES(c, pais){
    const mx = c.kind === 'mx';
    const derechos = mx
      ? `<p>Tienes derecho a <b>Acceder</b> a tus datos, <b>Rectificarlos</b> si son inexactos, <b>Cancelarlos</b> cuando consideres que no se usan conforme a la ley y <b>Oponerte</b> a su uso para fines específicos (derechos ARCO). También puedes <b>revocar tu consentimiento</b> y <b>limitar el uso o divulgación</b> de tus datos, incluso inscribiéndote en el Registro Público para Evitar Publicidad de la PROFECO.</p>`
      : `<p>Tienes derecho a acceder a tus datos, rectificarlos, suprimirlos, oponerte a su tratamiento, solicitar la limitación del tratamiento, a la portabilidad de tus datos y a no ser objeto de decisiones basadas únicamente en tratamientos automatizados. Cuando el tratamiento se base en tu consentimiento, puedes retirarlo en cualquier momento, sin que ello afecte a la licitud del tratamiento previo.</p>`;
    return [
      `<p>De conformidad con lo dispuesto por ${c.law} y demás normativa aplicable (en adelante, la “Legislación de Datos Personales”), se emite el presente Aviso de Privacidad para los usuarios de EatShop en ${esc(pais)}.</p>`,
      sec(1, 'Identidad y domicilio del responsable', empresaES().replace('es el responsable del servicio', 'es el responsable del tratamiento de tus datos personales')),
      sec(2, 'Datos personales que tratamos', ul([
        '<b>Cuenta:</b> correo electrónico y contraseña (guardada cifrada; nunca la vemos), país e idioma. Si entras con Google o Facebook, recibimos tu nombre, tu correo y tu foto de perfil; nunca tu contraseña de esas cuentas.',
        '<b>Perfil y negocio:</b> tu nombre, foto, teléfono y cumpleaños si los agregas, nombre del negocio, tipo de comida, logotipo, número de WhatsApp, horarios, dirección y, si usas tu ubicación, sus coordenadas.',
        '<b>Tu menú y tus ventas:</b> diseño elegido y diseños guardados, productos, fotos, precios, costos, existencias, extras, promociones, pedidos, ventas y estadísticas y, si usas la versión para computadora, tus cortes de caja.',
        '<b>Empleados, si los agregas:</b> nombre, puesto, permisos y contraseña o NIP.',
        '<b>Datos de tus clientes:</b> nombre, teléfono, dirección y ubicación de entrega y notas de los pedidos que recibes por tu Tienda digital o que tú capturas.',
        '<b>Pagos:</b> estado de tu suscripción y el identificador de tu cliente en Stripe o en la tienda de apps. No guardamos números de tarjeta.',
        '<b>Cobros con tarjeta, si los activas:</b> los datos que Stripe exige para verificarte y depositarte (nombre, fecha de nacimiento, RFC, correo, teléfono, dirección y CLABE). Los enviamos directamente a Stripe y no los conservamos.',
        '<b>Datos técnicos:</b> tipo de dispositivo, sistema operativo, navegador, dirección IP, fecha y hora de acceso y registros de errores.'
      ]) + `<p>No te pedimos datos personales sensibles (como salud, creencias religiosas, origen étnico, preferencias sexuales u opiniones políticas). Te pedimos que no los escribas en notas ni comentarios.</p>`),
      sec(3, 'Finalidades del tratamiento', `<p><b>Finalidades necesarias</b> para darte el Servicio:</p>` + ul([
        'Crear y administrar tu cuenta, verificar tu correo y mantener tu sesión segura.',
        'Si te registras con un número de teléfono, comprobar que esté en una sola cuenta (no le enviamos códigos).',
        'Crear y publicar tu menú digital, recibir los pedidos de tus clientes y mostrarte tus productos, historial, estadísticas y promociones, además de las otras herramientas de gestión que uses.',
        'Mostrar a tus clientes tu menú, el nombre, logotipo, horario, WhatsApp, dirección y ubicación de tu negocio, cuando actives tu Tienda digital.',
        'Cobrar tu suscripción Premium y permitirte conectar tus cobros con Stripe.',
        'Sincronizar tus datos entre tus dispositivos y hacer respaldos.',
        'Darte soporte, atender tus solicitudes y avisarte de cambios importantes en el Servicio o en estos documentos.',
        'Prevenir fraudes, abusos y accesos no autorizados, y cumplir obligaciones legales.'
      ]) + `<p><b>Finalidades adicionales</b> (no necesarias para el Servicio): enviarte novedades y consejos de EatShop, pedirte tu opinión y elaborar estadísticas internas para mejorar el producto. Si no quieres que usemos tus datos para estas finalidades, escríbenos a ${mail}; tu negativa no afectará el Servicio.</p><p>No vendemos tus datos ni los usamos para publicidad de terceros.</p>`),
      c.kind === 'eu' ? sec(4, 'Base jurídica', ul([
        'La ejecución del contrato que aceptas al registrarte (Términos y Condiciones).',
        'El cumplimiento de obligaciones legales (por ejemplo, fiscales).',
        'Nuestro interés legítimo en mantener el Servicio seguro, prevenir fraudes y mejorarlo.',
        'Tu consentimiento, cuando lo pidamos (por ejemplo, para comunicaciones comerciales o para usar la ubicación de tu dispositivo).'
      ])) : '',
      sec(c.kind === 'eu' ? 5 : 4, 'Con quién compartimos tus datos', `<p>Solo compartimos tus datos con proveedores que nos ayudan a prestar el Servicio y que actúan siguiendo nuestras instrucciones y con medidas de seguridad, o cuando la ley lo exige:</p>` + ul([
        '<b>Supabase</b> (base de datos, almacenamiento de fotos y autenticación).',
        '<b>Stripe</b> (cobro de la suscripción y, si lo activas, cobros a tus clientes).',
        '<b>Google Play y App Store</b>, si contratas desde sus tiendas.',
        '<b>Google</b> (modelos de inteligencia artificial Gemini, solo con la información que envías al usar el escáner de carta).',
        '<b>Google y Facebook</b>, solo si eliges entrar con tu cuenta de alguno de ellos.',
        '<b>OpenStreetMap</b> (mapas y, cuando eliges un lugar en el mapa o tocas el icono de ubicación, convertir las coordenadas en una dirección).',
        '<b>Proveedores de envío de correo</b> (códigos de verificación y avisos).',
        '<b>WhatsApp</b>, solo cuando tú decides enviar un ticket o un pedido por ese medio.',
        '<b>Autoridades</b> competentes, cuando una ley o una orden lo exija.'
      ]) + `<p>Algunos de estos proveedores están fuera de ${esc(pais)} (por ejemplo, en Estados Unidos o la Unión Europea). Estas transferencias son necesarias para prestarte el Servicio${c.kind === 'eu' ? ' y se protegen con las garantías adecuadas, como decisiones de adecuación o cláusulas contractuales tipo aprobadas por la Comisión Europea' : ' y no requieren tu consentimiento conforme a la Legislación de Datos Personales'}.</p>`),
      sec(c.kind === 'eu' ? 6 : 5, 'Conservación', `<p>Conservamos tus datos mientras tengas tu cuenta. Si pides eliminarla, borramos tu cuenta y los datos de tu negocio en un plazo máximo de 30 días, salvo la información que debamos conservar por obligación legal (por ejemplo, registros de pagos), que se bloquea y se elimina al terminar el plazo legal. Las copias de respaldo se eliminan en su ciclo ordinario.</p>`),
      sec(c.kind === 'eu' ? 7 : 6, 'Seguridad', `<p>Aplicamos medidas de seguridad administrativas, técnicas y físicas para proteger tus datos contra daño, pérdida, alteración, destrucción o uso, acceso o tratamiento no autorizado: conexiones cifradas, contraseñas cifradas, reglas de acceso por cuenta y acceso limitado del personal. Ningún sistema es 100 % seguro; si ocurre una vulneración que afecte de forma significativa tus derechos, te lo informaremos sin demora.</p>`),
      sec(c.kind === 'eu' ? 8 : 7, 'Tus derechos y cómo ejercerlos', derechos + `<p>Para ejercerlos, escribe a ${mail} con el asunto “Derechos ${mx ? 'ARCO' : 'de protección de datos'}”, indicando tu nombre, el correo de tu cuenta, el derecho que quieres ejercer y una descripción clara de lo que pides. Podemos pedirte que acredites tu identidad. Te responderemos en un plazo máximo de ${c.plazo}. Si consideras que no atendimos tu solicitud conforme a la ley, puedes acudir a ${c.auth}.</p><p>También puedes eliminar tu cuenta directamente desde la app o desde la página “Eliminar cuenta”.</p>`),
      sec(c.kind === 'eu' ? 9 : 8, 'Datos de tus clientes y empleados', `<p>Respecto de los datos que tu negocio captura de sus clientes y empleados, tu negocio es el responsable y EatShop actúa como encargado: solo los tratamos para prestarte el Servicio, no los usamos para otros fines y los eliminamos cuando lo pidas o al cancelar tu cuenta.</p>`),
      sec(c.kind === 'eu' ? 10 : 9, 'Cookies y almacenamiento en tu dispositivo', `<p>Usamos el almacenamiento de tu navegador o de la app (como localStorage, IndexedDB y caché) para mantener tu sesión, recordar tu país, tus preferencias, una copia de tus datos para trabajar sin internet y las fotos de tus productos. No usamos cookies de publicidad ni de seguimiento de terceros. Puedes borrar estos datos desde la configuración de tu navegador; si lo haces, tendrás que volver a iniciar sesión.</p>`),
      sec(c.kind === 'eu' ? 11 : 10, 'Menores de edad', `<p>EatShop es una herramienta para negocios y no está dirigida a menores de 18 años. No recabamos de forma intencional datos de menores; si detectamos que lo hicimos, los eliminaremos.</p>`),
      sec(c.kind === 'eu' ? 12 : 11, 'Cambios a este Aviso', `<p>Podemos actualizar este Aviso por cambios legales o en el Servicio. La versión vigente estará siempre disponible en la app con su fecha de actualización y, si el cambio es importante, te avisaremos en la app o por correo.</p>`),
      sec(c.kind === 'eu' ? 13 : 12, 'Contacto', `<p>Para cualquier duda sobre este Aviso o sobre tus datos, escríbenos a ${mail}.</p>`)
    ].join('');
  }

  /* ===================== ENGLISH (other countries) ===================== */
  function empresaEN(rol){
    return `<p>EatShop (named EatShop Panel in the app for businesses)${EMPRESA.razon ? ` (${esc(EMPRESA.razon)})` : ''}, hereinafter “EatShop”, “we” or “us”${EMPRESA.domicilio ? `, with its address at ${esc(EMPRESA.domicilio)}` : ''}, is ${rol} and can be contacted at ${mail}.</p>`;
  }
  function terminosEN(c, pais){
    return [
      `<p>These Terms and Conditions (the “Terms”) govern access to and use of the EatShop application, website and services (the “Service”) by food businesses and their users in ${esc(pais)}. Please read them carefully: by creating your account or using the Service, you agree to these Terms and to our Privacy Notice. If you do not agree, do not use the Service.</p>`,
      sec(1, 'Who we are', empresaEN('the provider of the Service')),
      sec(2, 'What EatShop is', `<p>EatShop is an application for creating <b>digital menus</b> for restaurants, cafés and other food businesses. Among other features, it lets you choose a design for your menu, add your products with photos, prices, extras and promotions, activate your Digital Store, share it with a link, receive your customers’ orders, view your history and statistics and, optionally, accept card payments through Stripe. Some features use artificial intelligence.</p><p>The computer version may include other tools to manage your business, such as recording in-store sales, cash register, customers and staff. Available features may vary depending on your device and plan.</p><p>EatShop is a tool. It does not sell food, does not prepare or deliver orders and is not a party to the relationship between your business and your customers.</p>`),
      sec(3, 'Registration and account', ul([
        'To create your account you need an email address and a password, or you can sign in with Google or Facebook when those options are available. To activate your Digital Store we will also ask for your business details, such as name, address and WhatsApp number. All of them must be true, complete and up to date.',
        'You must be at least 18 years old and have the legal capacity to bind the business you register.',
        'If you register with a phone number, that number can only be used in one account. We do not send codes to it; we use it to identify the business and contact you if needed.',
        'If you register with your email, you confirm it with a code we send you. You are responsible for keeping your password and user PINs confidential and for all activity in your account. Tell us immediately at ' + mail + ' if you suspect unauthorized use.',
        'If you add staff to your account, each person can have their own permissions. You are responsible for who has access to your account and for what they do in it.'
      ])),
      sec(4, 'Plans, Premium and payments', ul([
        'The Basic plan is free and requires no card: you can set up your store, add staff and record unlimited sales from a phone. On computers and tablets it includes up to 300 completed sales per month; when you reach the limit you can keep selling that same day and, from the next day, new sales are paused until the next month or until you activate Premium.',
        'Premium is a monthly subscription at the price shown in the app before you subscribe, plus any applicable taxes. It unlocks, among other features, activating the Digital Store, unlimited sales on all your devices, unlimited AI menu scans and all statistics.',
        'If you have never had Premium, you may be offered one free week. To start it you register your card and nothing is charged that day; when the 7 days end, the first month is charged automatically unless you cancel before. It is available once per account.',
        'The subscription is charged in advance and renews automatically every month using the same payment method until you cancel. Payments are processed by Stripe or by the app store you subscribed through (Google Play or App Store), under their own terms.',
        `You may cancel at any time from Billing in the app or by writing to ${CORREO} (or from Google Play or the App Store if you subscribed there); cancellation takes effect at the end of the period already paid. Unless applicable law requires otherwise, we do not refund partial periods.`,
        'If a payment fails or you cancel, your account is not deleted or paused: only Premium features are turned off and all your data is kept.',
        'We may change prices. We will notify you at least 30 days in advance and the new price will apply from your next renewal; if you do not agree, you may cancel before then.'
      ])),
      sec(5, 'Card payments from your customers (Stripe)', `<p>If you enable card payments, your business creates and connects its own Stripe account. Stripe processes the payments; EatShop does not receive, store or handle card details or the money from your sales. By connecting you accept the Stripe Services Agreement and its terms, including its fees. Your business is responsible for refunds, chargebacks, disputes, taxes and obligations arising from those payments.</p>`),
      sec(6, 'Your digital menu, designs and orders', `<p>The menu designs offered by EatShop belong to us or our licensors: you may use them to display your menu within the Service while you have an account, but you may not copy, resell or use them outside it. We may add, change or remove designs. When you activate your Digital Store, your menu becomes public to anyone with the link.</p><p>The Digital Store lets you publish your menu and receive orders from your customers. Your business alone is responsible for the information it publishes (products, photos, prices, promotions, allergens, opening hours and delivery areas), for the preparation, quality, hygiene and safety of the food, for delivery, for holding any permits and licenses required by the authorities (including health permits) and for serving its customers. The prices and promotions you publish are an offer from your business, not from EatShop.</p>`),
      sec(7, 'Acceptable use', `<p>You agree to use the Service only for your food business and lawfully. You must not:</p>` + ul([
        'Use it for illegal or fraudulent activities or to sell prohibited products or products without the required permits.',
        'Provide false information, impersonate another person or business, or use a phone number or email address that does not belong to you.',
        'Attempt to access accounts, data or systems that are not yours, breach security, reverse engineer or interfere with the operation of the Service.',
        'Use bots, scraping or any other means to overload or copy the Service.',
        'Publish content that is offensive, misleading, infringes third-party rights or contains malware.',
        'Resell, sublicense or make the Service available to third parties without our written permission.'
      ])),
      sec(8, 'Your content', `<p>The information, photos, products, prices and other content you upload (“Content”) belongs to you. You grant us a limited, non-exclusive, royalty-free, worldwide license to host, copy, process and display it solely to provide the Service to you (for example, to publish it in your Digital Store). You confirm that you have the right to use that Content and that it does not infringe third-party rights. This license ends when you delete the Content or your account, except for backup copies, which are deleted within the periods set out in the Privacy Notice.</p>`),
      sec(9, 'Your customers’ and staff’s data', `<p>When you enter data about your customers (for example, name, phone number or delivery address) or your staff into EatShop, your business is the controller of that data and we only process it on your behalf to provide the Service. It is your responsibility to inform them, obtain their consent where the law requires it and handle their requests. Do not enter sensitive data that is not necessary.</p>`),
      sec(10, 'Artificial intelligence features', `<p>Some features (such as the menu scanner) use third-party artificial intelligence models. Results may contain errors or omissions: review them before using them. You decide what to save and you are responsible for the information you publish or use based on them.</p>`),
      sec(11, 'Tax obligations', `<p>EatShop helps you receive orders and review your sales, but it does not replace your accounting or your tax obligations. The receipts generated by the app are not tax invoices. Your business is responsible for complying with the tax and invoicing rules of ${esc(pais)} and for declaring and paying the taxes that apply to it.</p>`),
      sec(12, 'Intellectual property', `<p>The Service, its software, menu designs, logos, trademarks, texts and illustrations are owned by EatShop or its licensors and are protected by intellectual property laws. We grant you a personal, limited, revocable, non-exclusive and non-transferable license to use the Service in accordance with these Terms. You acquire no other rights.</p>`),
      sec(13, 'Availability, backups and changes', `<p>We work to keep the Service available at all times, and some features work offline, but there may be interruptions due to maintenance, updates or third-party failures (internet, cloud providers, app stores or Stripe). We may improve, modify or remove features; if we remove an essential Premium feature you have already paid for, we will notify you in advance. We recommend that you keep your own backups of important information.</p>`),
      sec(14, 'Limitation of liability', `<p>To the fullest extent permitted by law, the Service is provided “as is” and “as available”. EatShop is not liable for indirect or consequential damages, lost profits, lost sales or lost data, or for acts of third parties (including your staff, your customers, Stripe, app stores and internet providers). Our total liability to you for any claim related to the Service will not exceed the amount you paid us in the 12 months before the event giving rise to it. Nothing in these Terms limits any rights you have under applicable law that cannot be waived, including consumer protection laws${c.kind === 'eu' ? ', and we remain liable for intent and gross negligence and for injury to life, body or health' : ''}.</p>`),
      sec(15, 'Indemnity', `<p>You agree to indemnify and hold EatShop harmless from any third-party claim (including from authorities and your customers) arising from your business, your Content, the products you sell or your breach of these Terms or of the law.</p>`),
      sec(16, 'Suspension and termination', `<p>You may stop using the Service and ask us to delete your account at any time from the app or by writing to ${mail}. We may suspend or terminate your account, with notice where possible, if you breach these Terms, if there are signs of fraud or unlawful use, or if an authority requires it. When your account is terminated, your data is handled as described in the Privacy Notice.</p>`),
      sec(17, 'Changes to these Terms', `<p>We may update these Terms. The current version will always be available in the app with its update date. If a change is material, we will notify you in the app or by email reasonably in advance. If you keep using the Service after the effective date, you accept the new Terms.</p>`),
      sec(18, 'Governing law and jurisdiction', `<p>These Terms are governed by the laws of ${esc(pais)}. Any dispute will be submitted to the competent courts determined by those laws, without prejudice to any mandatory consumer-protection rules that allow you to bring proceedings in your place of residence. Before going to court, please write to us so we can try to find a solution.</p>`),
      sec(19, 'Contact', `<p>For questions about these Terms, write to ${mail}.</p>`)
    ].join('');
  }
  function privacidadEN(c, pais){
    const eu = c.kind === 'eu', us = c.kind === 'us';
    let n = 0; const s = (t, b) => sec(++n, t, b);
    return [
      `<p>In accordance with ${c.law} and other applicable regulations (the “Data Protection Laws”), this Privacy Notice explains how EatShop handles the personal data of its users in ${esc(pais)}.</p>`,
      s('Identity of the controller', empresaEN('the controller of your personal data')),
      s('Personal data we process', ul([
        '<b>Account:</b> email address and password (stored encrypted; we never see it), country and language. If you sign in with Google or Facebook, we receive your name, email and profile photo; never your password for those accounts.',
        '<b>Profile and business:</b> your name, photo, phone number and birthday if you add them, business name, type of food, logo, WhatsApp number, opening hours, address and, if you use your location, its coordinates.',
        '<b>Your menu and sales:</b> chosen and saved designs, products, photos, prices, costs, stock, extras, promotions, orders, sales and statistics and, if you use the computer version, your cash register closings.',
        '<b>Staff, if you add them:</b> name, role, permissions and PIN.',
        '<b>Your customers’ data:</b> name, phone number, delivery address and location, and notes on the orders you receive through your Digital Store or enter yourself.',
        '<b>Payments:</b> your subscription status and your customer identifier at Stripe or the app store. We do not store card numbers.',
        '<b>Card payments, if you enable them:</b> the details Stripe requires to verify and pay you (name, date of birth, tax ID, email, phone, address and bank account). We send them directly to Stripe and do not keep them.',
        '<b>Technical data:</b> device type, operating system, browser, IP address, access date and time and error logs.'
      ]) + `<p>We do not ask for sensitive personal data (such as health, religious beliefs, ethnic origin, sexual orientation or political opinions). Please do not enter it in notes or comments.</p>`),
      s('Why we use your data', ul([
        'To create and manage your account, verify your email and keep your session secure.',
        'If you register with a phone number, to check that it is used in only one account (we do not send codes to it).',
        'To create and publish your digital menu, receive your customers’ orders and show you your products, history, statistics and promotions, plus any other management tools you use.',
        'To show your customers your menu and your business name, logo, opening hours, WhatsApp, address and location, when you activate your Digital Store.',
        'To charge your Premium subscription and let you connect your payments with Stripe.',
        'To sync your data across your devices and make backups.',
        'To provide support, handle your requests and notify you of important changes to the Service or to these documents.',
        'To prevent fraud, abuse and unauthorized access, and to comply with legal obligations.',
        'With your consent or where permitted by law, to send you EatShop news and tips and ask for your feedback. You can opt out at any time by writing to ' + mail + '.'
      ]) + `<p>We do not sell your personal data and we do not use it for third-party advertising${us ? '. We do not “sell” or “share” personal information as those terms are defined in the CCPA' : ''}.</p>`),
      eu ? s('Legal bases', ul([
        'Performance of the contract you accept when you register (Terms and Conditions).',
        'Compliance with legal obligations (for example, tax obligations).',
        'Our legitimate interest in keeping the Service secure, preventing fraud and improving it.',
        'Your consent, where we ask for it (for example, for marketing communications or to use your device’s location).'
      ])) : '',
      s('Who we share your data with', `<p>We only share your data with providers that help us run the Service, who act on our instructions and apply security measures, or where the law requires it:</p>` + ul([
        '<b>Supabase</b> (database, photo storage and authentication).',
        '<b>Stripe</b> (subscription billing and, if you enable it, payments from your customers).',
        '<b>Google Play and App Store</b>, if you subscribe through them.',
        '<b>Google</b> (Gemini artificial intelligence models, only with the information you send when using the menu scanner).',
        '<b>Google and Facebook</b>, only if you choose to sign in with your account from either of them.',
        '<b>OpenStreetMap</b> (maps and, when you choose a place on the map or tap the location icon, turning coordinates into an address).',
        '<b>Email delivery providers</b> (verification codes and notices).',
        '<b>WhatsApp</b>, only when you choose to send a receipt or an order through it.',
        '<b>Competent authorities</b>, when a law or order requires it.'
      ]) + `<p>Some of these providers are located outside ${esc(pais)} (for example, in the United States or the European Union). ${eu ? 'Where your data is transferred outside your jurisdiction, we rely on adequacy decisions or standard contractual clauses approved by the competent authorities, or other appropriate safeguards.' : 'These transfers are necessary to provide the Service and are protected with appropriate contractual and security safeguards.'}</p>`),
      s('Retention', `<p>We keep your data for as long as you have an account. If you ask us to delete it, we delete your account and your business data within 30 days at the latest, except for information we must keep by law (for example, payment records), which is restricted and deleted when the legal period ends. Backup copies are deleted in their normal cycle.</p>`),
      s('Security', `<p>We apply administrative, technical and physical security measures to protect your data against damage, loss, alteration, destruction or unauthorized use, access or processing: encrypted connections, encrypted passwords, per-account access rules and limited staff access. No system is 100% secure; if a breach significantly affects your rights, we will inform you without undue delay${eu ? ' and notify the supervisory authority where required' : ''}.</p>`),
      s('Your rights and how to exercise them', `<p>${eu
          ? 'You have the right to access, rectify and erase your data, to object to and restrict its processing, to data portability and not to be subject to decisions based solely on automated processing. Where processing is based on your consent, you may withdraw it at any time without affecting the lawfulness of prior processing.'
          : us
            ? 'Depending on your state, you may have the right to know and access the personal information we hold about you, to correct it, to delete it, to obtain a portable copy and to opt out of its sale or sharing (we do not sell or share it). We will not discriminate against you for exercising these rights. You may use an authorized agent to make a request on your behalf.'
            : 'You have the right to access the personal data we hold about you, to correct it, to request its deletion, to object to or limit certain uses and to withdraw your consent where processing is based on it, as provided by the Data Protection Laws.'}</p><p>To exercise them, write to ${mail} with the subject “Data protection rights”, stating your name, the email of your account, the right you wish to exercise and a clear description of your request. We may ask you to verify your identity. We will respond within ${c.plazo}. If you believe we have not handled your request in accordance with the law, you may contact ${c.auth}.</p><p>You can also delete your account directly from the app or from the “Delete account” page.</p>`),
      s('Your customers’ and staff’s data', `<p>For the data your business collects about its customers and staff, your business is the controller and EatShop acts as a processor: we only process it to provide the Service to you, we do not use it for other purposes and we delete it when you ask us to or when you close your account.</p>`),
      s('Cookies and storage on your device', `<p>We use your browser’s or the app’s storage (such as localStorage, IndexedDB and cache) to keep your session, remember your country and preferences, keep a copy of your data so you can work offline and store your product photos. These are strictly necessary for the Service. We do not use advertising or third-party tracking cookies. You can delete this data from your browser settings; if you do, you will need to log in again.</p>`),
      s('Children', `<p>EatShop is a tool for businesses and is not intended for anyone under 18. We do not knowingly collect children’s data; if we find out that we have, we will delete it.</p>`),
      s('Changes to this Notice', `<p>We may update this Notice due to legal changes or changes to the Service. The current version will always be available in the app with its update date and, if a change is material, we will notify you in the app or by email.</p>`),
      s('Contact', `<p>For any question about this Notice or your data, write to ${mail}.</p>`)
    ].join('');
  }

  /* ===================== Pantalla ===================== */
  const TXT = {
    es:{ marca:'Legal', terminos:'Términos y Condiciones', privacidad:'Aviso de Privacidad', act:'Última actualización', cerrar:'Cerrar', tab_t:'Términos', tab_p:'Privacidad' },
    en:{ marca:'Legal', terminos:'Terms and Conditions', privacidad:'Privacy Notice', act:'Last updated', cerrar:'Close', tab_t:'Terms', tab_p:'Privacy' }
  };
  const st = { pais:'MX', doc:'t' };
  const uiLang = () => (P[st.pais] || P.MX).lang;

  function documento(){
    const c = P[st.pais] || P.MX, L = TXT[c.lang], pais = nombrePais(st.pais, c.lang);
    const t = st.doc === 't';
    const cuerpo = c.lang === 'es' ? (t ? terminosES(c, pais) : privacidadES(c, pais)) : (t ? terminosEN(c, pais) : privacidadEN(c, pais));
    return { tit:`<h1>${t ? L.terminos : L.privacidad}</h1><p class="vlg-fecha">${L.act}: ${new Date(ACT + 'T12:00:00').toLocaleDateString(c.lang === 'es' ? 'es-MX' : 'en-US', { day:'numeric', month:'long', year:'numeric' })}</p>`, cuerpo };
  }
  function pintar(){
    const el = document.getElementById('vpLegal'); if(!el) return;
    const c = P[st.pais] || P.MX, L = TXT[c.lang], ui = uiLang();
    const paises = Object.keys(P).map(cc => ({ cc, n:nombrePais(cc, ui) })).sort((a, b) => a.n.localeCompare(b.n, ui));
    el.querySelector('.vlg-pais span').textContent = nombrePais(st.pais, ui);
    el.querySelector('.vlg-pais select').innerHTML = paises.map(p => `<option value="${p.cc}"${p.cc === st.pais ? ' selected' : ''}>${esc(p.n)}</option>`).join('');
    el.querySelector('.vlg-otro').textContent = st.doc === 't' ? L.tab_p : L.tab_t;
    el.querySelector('.vlg-x').setAttribute('aria-label', L.cerrar);
    const main = el.querySelector('.vlg-main');
    const d = documento(); el.querySelector('.vlg-tit').innerHTML = d.tit; main.innerHTML = d.cuerpo;
    main.lang = c.lang; document.documentElement.lang = c.lang;
    document.title = 'EatShop Legal · ' + (st.doc === 't' ? L.terminos : L.privacidad);
    window.scrollTo(0, 0);
  }

  window.vpLegalAbrir = function(doc, cc){
    st.pais = P[cc] ? cc : 'MX';
    st.doc = doc === 'p' ? 'p' : 't';
    let el = document.getElementById('vpLegal');
    if(!el){
      el = document.createElement('div');
      el.id = 'vpLegal'; el.className = 'vlg'; 
      el.innerHTML = `<header class="vlg-top"><div class="vlg-a">
          <button type="button" class="vlg-x" onclick="vpLegalCerrar()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/></svg></button>
          <label class="vlg-pais"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9.500 6 6 6-6"/></svg><select aria-label="País" onchange="vpLegalPais(this.value)"></select></label></div>
          <div class="vlg-b"><b class="vlg-marca">EatShop</b><button type="button" class="vlg-otro" onclick="vpLegalOtro()"></button></div></header>
        <div class="vlg-tit"></div><main class="vlg-main"></main>`;
      document.body.appendChild(el);
    }
    pintar();
  };
  /* La X cierra la pestaña; si el navegador no deja (no la abrió la app), regresa a EatShop. */
  window.vpLegalCerrar = function(){
    if(parent !== window && parent.vpHojaCerrar) return parent.vpHojaCerrar();      /* dentro de la app: se va hacia abajo (vendo-hoja.js) */
    try{ window.close(); }catch(e){}
    setTimeout(() => { if(!window.closed) location.href = './'; }, 120);
  };
  function url(){ try{ history.replaceState(null, '', '?' + (document.documentElement.classList.contains('hoja') ? 'hoja=1&' : '') + 'pais=' + st.pais + '&doc=' + st.doc); }catch(e){} }
  window.vpLegalPais = function(cc){ if(P[cc]){ st.pais = cc; url(); pintar(); } };
  window.vpLegalDoc = function(d){ st.doc = d; url(); pintar(); };
  window.vpLegalOtro = () => vpLegalDoc(st.doc === 't' ? 'p' : 't');
  window.VP_LEGAL_PAISES = Object.keys(P);
})();
