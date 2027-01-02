# Notas para Claude (EatShop)

Reescritas el 1 ene 2027: aquí SOLO va lo que vale hoy. Las de antes (288 KB, llenas de diseños que ya no existen) hacían que
reapareciera un diseño viejo. **Cuando cambies algo, corrige o borra su renglón aquí; no agregues otro encima que lo contradiga.**
Las notas de antes siguen en git (`git show afa02cd:CLAUDE.md`), solo para consultar por qué se hizo algo.

## Lo básico
- App de **menús digitales para negocios de comida**. **EatShop Panel** = la del negocio. **EatShop** = lo que ve el cliente ("Hecho con EatShop"). Escríbelo así. Nunca VendoPlus, Duet, Shop UI ni MyShopy a la vista (por dentro sí siguen `duet`, `du-`, `vendo-`, `mesa_`).
- **Solo se trabaja en CELULAR.** PC y tablet NO se tocan: siguen con el diseño antiguo (ver `NOTAS-PC.md` solo si el usuario pide algo de PC).
- **Publicar al instante**: todo cambio se sube a `main` sin pedir permiso ni abrir pull request, y se avisa.
- El usuario no es programador: español sencillo, corto. No le inventes pantallas, textos ni diseños que no pidió.
- **Cambiar, no encimar**: edita o borra la regla original. Si pide quitar algo, se quita de verdad (HTML, CSS, JS y fotos).
- Dominio: vendoplusoficial.com hasta que compre eatshopoficial.com (no cambies `CNAME` antes, se cae). Correo: `contacto.eatshop@gmail.com`.
- Supabase: no se toca sin avisarle. Lo que ya autorizó: `vp-borrar-cuenta`, `stripe-negocio`, `vp-suscripcion`, Envío gratis (`vendo_promo_envio`) y `guardar_siempre_sin_premium` (cada quien guarda SIEMPRE lo suyo aunque se venza Premium; no lo regreses).

## Reglas fijas de diseño (las repitió varias veces)
- **NADA DE GRIS**: secciones, subsecciones, hojas y cuadros sobre BLANCO PURO `#FFFFFF` (también detrás de la hora y abajo). Tarjetas blancas con filito. Botones blancos con filito (`inset 0 0 0 1px rgba(20,16,40,.1)`), nunca grises ni grises cafés. Única excepción: "Siguiente" de Cobros, `#DADADC` hasta que está todo.
- **Azul** `#2B90FF` (fondos, botones, interruptores, gráficas), `#0F78E6` (letras), `#1168C9` (oscuro), `#E4F1FF` / `#A9D3FF` / `#7CBBFF` (claritos). Lo principal también puede ir NEGRO `#242424` (Agregar producto, Crear cliente, Crear descuento, pasos de Cobros). Verde SOLO en las etiquetas Activo / Elegido. Nada morado (salvo el propio de Stripe).
- **Letra Instrument** en todo; títulos de TODAS las secciones centrados arriba, 600 de 22.2px. Mide igual en pantallas nuevas.
- **Al escribir NO se marca el contorno de ninguna casilla**, de ningún color. Casillas de letras: dicen lo que son, sin ejemplos ("Ej. …"); las de números sí llevan su 0.
- **Sin dibujos de cristal en NINGÚN lado** (los últimos, los 4 de Prepara tu tienda, los quitó el 2 ene): las pantallas van solo con texto y botón. No los regreses. Los iconos de Descuentos van a COLOR (Phosphor duotone), no negros. Iconos de librería (Phosphor, simple-icons), nunca dibujados a mano. Si cambias un dibujo súbele su `?v=`; las fotos de `menus/` cambian de NOMBRE.
- Sin textos de ayuda de más, sin porcentajes de cambio, sin marcas reales (ni logos, ni fotos, ni textos copiados de Shopify, Rappi, etc.).
- **Nada difuminado arriba al deslizar**: blanco liso. Las pantallas que suben no oscurecen lo de atrás; solo los avisos y cuadros chicos.
- **Botones y textos sin sombra de color.** Avisos (`toast`) sin icono. Avisos de confirmar: `duAlerta` (también `askConfirm` en celular).
- **Producto sin foto = BLANCO con el icono de foto** (`DU_SINF`, `SINF`), nunca gris ni con la letra.
- Paréntesis en el nombre de un producto: más chicos (`vpNom`; úsalo en lugar de `escapeHtml` al pintar un nombre).

## Moverse por la app
- **Barra** (`#vpCelNav`): casita = Tienda digital (`menu`, aquí ABRE la app, `vpInicia()`), tiendita = Diseños (`inicio`), Productos, 3 rayitas (`mas`) y a la derecha, en su círculo, Sucursales (al Personal le sale "Se acabó").
- **3 rayitas** (`renderMas`): Historial de pedidos, Clientes, Descuentos, Finanzas, Informes y estadísticas, Información de negocio, Personal, Facturación, Dominios. Iconos `DU_MIC`, dibujados para EatShop. No se marca dónde estás. Crear pedido sale solo sin tienda activa; Escanear con IA solo sin productos.
- **Subsección** = entra de LADO (`duEmpuja('du-entra' / 'du-sale')`), "<" a la izquierda, título en medio. **Perfil** es al revés: entra desde la IZQUIERDA y se va por ahí (`du.rev`). **Regresar = UN paso y en la posición en que se dejó.** Lo que se abre desde las 3 rayitas regresa a las 3 rayitas.
- **Hoja** = `duHoja(titulo, html, guardar)` / `duHojaDato` (un dato suelto) / `duHojaNota`: sube completa, X o jalarla la cierra; la X se vuelve Cancelar | Guardar solo si de verdad cambió algo.
- **Menú chico** = `duMenu` (sale del botón que se tocó, `duGota`). Botones de **dejar presionado** = `duPresiona`.
- **TODAS las secciones entran subiendo** (`duEntraSec`): completa y pareja, 26px, 440 ms, SIEMPRE en una sola pieza (también las vacías y la lista de Productos, `.du-pr-l`): con textos o renglones cada uno por su lado "temblaba". Mientras sube, lo que llega de la nube espera (`du.entra`). Las que entran de lado y los menús de muestra NO la llevan. Las 3 rayitas solo suben al ENTRAR, no al regresar.
- **Presionar**: UN solo lugar, el bloque PRESIONAR al final de vendo-duet.js (propiedad `scale`; `el.animate` en todo menos iPhone). No pongas `:active` con transform. Productos y categorías no se achican.
- Tocar en la barra la sección donde ya se está solo sube; no se vuelve a dibujar. Por la barra las secciones abren arriba. Recargar se queda en la misma sección (`duVistaGuarda`, claves en `DU_VK`).
- `duCubre(...)` / `duEspera()` = pantalla blanca con bolitas (cambiar sucursal o usuario, cerrar sesión, eliminar cuenta): segundo y medio.

## Reglas técnicas del celular (cada una costó un error)
- **`vpCasa()`** o `matchMedia('(max-width:699px)')` para saber si es celular; nunca `innerWidth`. Un celular acostado sigue siendo celular (`vp-cel-pre`).
- **iPhone, Safari 26**: nada `fixed` / `sticky` puede tocar los últimos 10px de abajo ni llenar la pantalla (deja blanca la zona de la dirección). La página se ve detrás de la dirección (`html.du-hondo`). Lo oscuro de las hojas va `absolute`.
- **Dos dedos no acercan la página** y, si Safari la trae acercada (la guarda al recargar: todo se sale a la derecha), `duDerecha` la abre derecha sola. No lo quites.
- **El encabezado es siempre el mismo, `fixed`, y mide LO MISMO en todas** (64.8px + la hora). Se esconde con `visibility`, nunca `display:none`. `#view` sin capa y el encabezado con la suya siempre.
- **Sin `zoom`** en pantallas nuevas ni en nada que se anime. Sin `translate3d` / `will-change:transform` dentro de algo con zoom.
- Dibujos de pantallas vacías con su alto ESCRITO en el CSS (`--w`), si no el título brinca.
- Fluidez con ahorro de batería: deslizamiento PROPIO del celular, solo `transform` / `opacity`, nada de `touchmove` / `wheel` sin `passive` en `document`, sin `backdrop-filter` en lo que se desliza (`du-lento`).
- Al cambiar de pantalla con la página en vuelo, `duFrena()` (ya va en `goTo`).
- **Diseños en iPhone va SIN scroll-snap** (`html.du-ios`, `du.va`, `duPagina`); en Android lo lleva el celular con su scroll-snap. Al detenerla con el dedo NUNCA va en contra. Una sección por jalón.
- Con el teclado abierto nada se desliza; las casillas se enfocan al llegar (`duFocoY`, `duPfTecla`). Casillas que no son de una persona: `type="search"` y sin la palabra "nombre" (si no, iPhone ofrece un contacto).
- Renglones que se arrastran: `ontouchstart="event.preventDefault()"` en el asa y nada de `:active{transform}` ni `transition`.
- iPhone: la entrada de lado usa copias (`duEmpujaIos`, `duLamina`; nunca clones un `<iframe>`; fotos `decoding="sync"`).
- **No repitas nombres de función** en vendo-duet.js: `grep -o "^function [A-Za-z0-9_]*" vendo-duet.js | sort | uniq -d`.

## Archivos
- `index.html`: motor (ventas, productos, nube, tienda del cliente) + PC. `vendo-duet.js` / `.css`: TODO el diseño del celular. `vendo-web-negocio.js` / `vendo-web.css`: Configuración, Datos del menú y pedidos recibidos (y los estilos `.wbx` de la canasta del cliente). `vendo-crea.js` / `.css`: el creador de menús. `vendo-menu.js`: el menú que ven los clientes con su diseño y sus pedidos. `vendo-premium.js`, `vendo-escaner-ia.js`, `vendo-mesas.*`, `vendo-hoja.*` (Términos dentro de la app), `vendo-legal.*`, `vendo-app.js` / `vendo-bridge.js` (app de Android), `vendo-apps.js` (Rappi, DiDi, Uber: APAGADO).
- `duet/`: acceso (iniciar sesión, crear cuenta) y los menús de la pasarela (`duet/menus`). `menus/`: los diseños de menú. `legal.html`, `privacidad.html`, `eliminar-cuenta.html`: dados en las tiendas de apps, no los borres ni les cambies el nombre.
- **Sube el `?v=`** en index.html de cada archivo que cambies. SIEMPRE el de vendo-duet.js al publicar: con él la app se actualiza sola (`duNueva`). En `menus/`: `python3 marca/creador/versiones.py`.
- `sw.js`: el celular abre con su copia y baja la versión nueva por detrás. **No cambies `CACHE`.** Con datos o mal internet la app reintenta sola (`du-carga-pre`).
- Al publicar, `.github/workflows/publicar.yml` comprime (`.github/minificar.js`); en `main` el código queda legible. Lo ideal: Settings → Pages → Source = "GitHub Actions".
- Claves `mesa_…` = de la cuenta (se suben a la nube). Lo de CADA celular va en `vp_este_cel` (`duCel()` / `duCelPon()`). Lo que guardes en memoria de una cuenta, límpialo en `vpResetCuenta()`.
- **Ya NO existen** (se borraron el 1 ene, no los regreses): `vendo-web.js` y su editor (`WB_PLANTILLAS`, `wconfig`, `weditor`, `wedita`, Salón, Brasa), Horario aparte en celular, hojas viejas de Existencias, Abono, Pedidos en espera, Impresora rápida, Olvidé mi contraseña, Color y Banner del menú, el carrito viejo en celular (`openCartSheet` ahí solo manda a Crear pedido o a Cobrar).

## Acceso (`duet/`)
- **Sin bienvenida** (la quitó el 2 ene, con sus objetos 3D): abre directo en **Iniciar sesión** → Crear cuenta → código → contraseña → pantalla blanca de tarjetas EN BLANCO (`#fin`, solo al crear cuenta) → la app. El acceso es AZUL (se probó en negro el 2 ene y lo regresó). Arriba, `#pasa`: pasarela de menús en 3 columnas inclinadas que solo bajan, terminando en una ONDA suave que sube a la derecha (`#cuna`), ni recta ni redonda; lo azul queda solo detrás del nombre. Esos menús (`duet/menus/m0…m8.webp`) son fotos de los diseños hechos a mano de `menus/` (los del creador se veían de IA) y salen de `node marca/creador/pasarela.js`. No animes la opacidad de las columnas: temblaba. Ninguna animación tapa la pantalla de un color.
- Arriba la E azul y "EatShop Panel". Las pantallas no se deslizan ni se recargan jalando. Ya aprobó cómo se mueve con el teclado y Face ID: no lo cambies (`camara()`, `FLOTA`, `puedeCara`). En iPhone sube solo lo justo.
- Cuentas: el mismo Supabase y la misma sesión (`LLAVE_SES`). Google y Facebook: faltan las claves (las pone él en Supabase).
- `duet/` tiene candado (Content-Security-Policy): ahí no sirven estilos puestos desde JavaScript.
- Logo: la E de hamburguesa (`marca/eatshop-*`). Panel = fondo blanco con E azul; cliente = azul con E blanca.

## Tienda digital (`duTiendaHTML`)
- Arriba perfil | buscar | campana. Sin activar: **4 pasos UNO POR UNO** (productos, información, datos del menú, diseño) con su círculo, sin dibujos, en AZUL: arriba un banner azul con el avance y dos menús asomándose, y abajo cada paso en su tarjeta con su círculo a un lado, sin flecha ">"; los que siguen, apagados. El link se crea solo (no es requisito).
- Activa: nombre con compartir, ruedita (Configuración, `wajustes`: Nombre, WhatsApp, Link, Datos del menú, Recibir pedidos, Elegir diseño) y + (directo a Crear pedido). Pedidos en tarjetas; `pedhoy` y `pedweb` son subsecciones. Los pedidos entran DIRECTO a "Por cobrar".
- Al activar: pantalla `activa`: solo palomita, confeti y el aviso, se quita SOLA a los 2 segundos (sin botones ni link).
- **La foto del negocio (`business.logo`) y la de perfil del usuario (`photo`) son DOS cosas**: nunca uses una en lugar de la otra; sin foto del negocio va el icono de foto (ya no sus iniciales).
- **Información de tu tienda** (`negocio`): foto, nombre, teléfono (ES el WhatsApp) y dirección de la sucursal ELEGIDA (arrastrando el mapa, `duNegMapa`). Listo solo con nombre, teléfono y dirección.
- **Datos del menú** (`datosmenu`, `dm…`): ÚNICO lugar de servicio, envío, pagos y horario. Sin tiempos de entrega. Horario en su hoja: Horario | Días libres. Se guarda solo.
- **Sucursales** (`duSucursales`): cuadro que crece desde el pin. Cada una con su menú (`mesa_products__<id>`, `duSucKey`, `duSucEn`; si una función usa productos de un pedido, agrégala a `envuelve`). UN SOLO LINK y el cliente elige. Sin dirección no la ven los clientes. Solo dueño o permiso `sucursales`.

## Productos
- UNA tarjeta blanca con filito por categoría, con rayita entre productos (como Crear pedido) y letra 500; sin tarjetas sueltas ni sombras: lo mareaba. Activo = puntito verde (se toca para cambiarlo); solo lo desactivado lleva etiqueta. Título de categoría, buscador con 2 flechitas (`duProdOrden`), sin pastillas. Vacío: sin dibujo, "Agrega tu primer producto" y botón negro que abre directo el producto nuevo.
- Dejar presionado = seleccionar (`duSel`, barra BLANCA `.du-slb`) y mover con las 2 rayitas solo dentro de su categoría.
- **Agregar / editar** (`duPf`): Estado; foto a la izquierda y al lado Nombre y Precio; Descripción (SOLO texto); Categoría; Inventario (solo Disponibles). Todo se escribe en su hoja. El formulario de siempre va escondido (`.du-pf-viejo`) y es el que se guarda. Sin variantes, precio de comparación ni varias medidas. Cobrar impuesto: el IVA siempre va incluido (`p.tax`).
- Categorías (`categorias`) = subsección. Escanear con IA (`escaner`) = subsección, 3 gratis al mes.

## Ventas
- **Crear pedido** (`sale`, `duPedidoHTML`): Productos, Detalles de contacto, Pago y Cobrar. `duPedElige` (seleccionar productos, aquí SÍ hay pastillas), `duPedLibre`, `duPedDescuento`, `duPedEnvioHoja`, `duPedClientes`, `duClienteNuevo`.
- **Cobrar** (`duCobrar`) = SOLO el total y el botón que se deja presionado; luego `duCobrado` (palomita, confeti `duConfeti` que sale de en medio, total, Imprimir | Compartir).
- **Historial** (`duHistorial`): por día, buscador con flechitas, sin fotos ni filtros. Un pedido (`pedido`): ticket en imagen y abajo solo Cancelar pedido (o Eliminar: SOLO el dueño).
- **Estadísticas** (`duEsHTML`): botón de fecha blanco, las 2 gráficas en CURVA, desglose, tarjetas y hasta abajo Lo más vendido con foto. Calendario `duEsCal`.
- `mesa_sales` se JUNTA por id entre celulares (`ventasJunta`, `ventasBaja`); lo eliminado en `mesa_sales_gone`. No subas `mesa_sales` sin juntar. `merge()` de pedidos vuelve a subir si este aparato va más adelante.
- Clientes: lista como el Historial, página con contacto y nota. Sin saldos ni deuda en celular.
- **Descuentos** (`duDesTipos`, `duDesForma`): productos, toda la tienda, 2x1 & 3x2, valor y envío gratis. Motor `promoCalc` = `vendo_promo_desc` en Supabase: si cambias uno, cambia el otro.

## Personal y cuenta
- **Personal** (vista `usuarios`): Administrador (todo) y Personal (`duPermsDe`). Cargo y, en la misma fila, el botón de permisos. Tocar a alguien CAMBIA de usuario (los que no son dueño escriben su contraseña: no lo quites). Contraseña mínimo 8, guardada como huella (`vpClaveHace` / `vpClaveVa`).
- **Cuenta**: Datos de la cuenta (Contraseña, Datos y privacidad) y Otras configuraciones (Impresora, Avisos, Pantalla encendida, Idioma, Actualizar): esas son de CADA celular. Eliminar cuenta borra en el momento (`vp-borrar-cuenta`).
- **Facturación / Premium**: TODO es gratis menos ACTIVAR el menú. Vista `plan` → `pago` → "Ya eres Premium". Semana gratis con tarjeta (una vez por cuenta). Cancelar: 3 puntitos.
- **Un número de teléfono = una sola cuenta** (`vp_tel_libre`, `vp_tel_reclamar`).

## Dinero (Stripe de los negocios)
- **Cobros** (`cobros`, `duCobros`): los pasos son de la app y Stripe solo confirma. El usuario eligió NO pagar: `controller` con fees `account`, losses y requirement_collection `stripe`. Lo escrito se guarda SOLO en ese celular (`vp_cobros_borrador`), nunca en `mesa_…`. El número de casa es opcional. Siguiente pasa al instante.
- **Finanzas** (`duFinHTML`): saldo con "Retirar a mi banco" al lado, lo que está en espera y Ver pagos. Círculo con − para apagar. Solo dice "Retiro en camino" si Stripe respondió bien. Dejar presionado: retirar y devolver.
- Un pedido con tarjeta NO le llega al negocio hasta que el pago está confirmado: `mdiEsperaPago(row)` mira `charge_status` y `received_at` (del servidor). No bases esa puerta en algo que mande el cliente.

## Los diseños de menú (`menus/`)
- Sección Diseños: Para ti | **Favoritos** (por dentro `mesa_du_guardado`). En Para ti: **Crear diseño**, **Mis diseños** (si hay; fila que se desliza de lado, con corazón `duCora` y 3 puntitos: editar, nombre, duplicar, eliminar). Ya NO hay plantillas aquí (las quitó el 2 ene: Clásico y Estilo redes sociales pasaron a Elige un esqueleto).
- **Ninguna plantilla a la vista** (`DU_OCULTAS` en vendo-duet.js). Clásico (28) y Estilo redes sociales (11) son 2 de los ESQUELETOS del creador; sus `d28.html` y `d11.html` siguen vivos SOLO para quien ya los tenía puestos (`DU_YA`: los edita en Configuración → Editar mi diseño): no los borres. Los otros 6 están guardados: Calle Brava (01), Café Lunar (08), Aurelia (05), Hanami (06), dulce lío (10), Brota (07); se borran solo si él dice "elimínalos".
- **Estilo redes sociales** (en el esqueleto y en d11): helados, donas, pasteles y café helado, sin tacos ni alcohol; su foto de perfil es la del negocio; la lupa abre Buscar (el buscador de siempre y las fotos repartidas); abajo de las historias NO va el nombre de la categoría, solo dentro; las historias se pasan de lado con el dedo y se cierran jalando hacia abajo; la nota se escribe ahí mismo; nada negro arriba ni abajo (sin foto, la historia es blanca).
- Cada `dNN.html` tiene su menú y carrito PROPIOS; motor `m.js`, estilos comunes `base.css`, letras en `l/`. Fotos: `c/` recortadas, `f/` completas, `t/NN_{a,b,s,v,t}.webp` portadas (salen de `dNN.html#portada`).
- Portadas: la comida grande y el nombre, sin celulares dibujados. domingo.brunch = el menú TAL COMO SE VE POR DENTRO (clases `pg…`, nunca `.po`). Aurelia BLANCA. dulce lío azul cielo. Hanami CLARO. Calle Brava: muro negro, tira roja rota y las brochetas `bro`.
- **Ya reciben pedidos de verdad** (2 ene, `vendo-menu.js`): lo del creador (`cr_…`) y, de antes, `m28` y `m11`. "Usar este diseño" = `duUsa(id)` → `mdCfg().du`; si faltan pasos manda a Tienda digital, si están todos activa (Premium). Lo que viaja publicado es `cfg.dis` (`vmPublica`: diseño + lo editado). El cliente lo ve en un cuadro (`vmRender`) y el cuadro pregunta todo a la app por `VIVO` (m.js): precios, envío por ubicación, mínimo, km, horario, pagos, sucursal. Sin `VIVO` (en Diseños) es de muestra y nada se manda. Sin diseño elegido el cliente ve la base blanca (`cgRender`). Un diseño en uso no se puede eliminar.
- Todo lo publicado entra limpio (`vmLimpio`, y `MENU.productos` quita < > y comillas): no metas texto del negocio sin eso. Si falla el envío, se reintenta con el MISMO número de pedido. Los tamaños salen como productos aparte ("Café (Grande)"). Los extras y "comer aquí" (QR) todavía no están en los diseños nuevos.
- **El "+" para agregar**: de fábrica SOLO en los esqueletos Carta, Categorías al lado, Botones y Tarjetas anchas, y en Calle Brava (ahí abre el platillo). "Arma tu pedido" lleva − 0 + en cada renglón. En los demás y en la base blanca NO: se toca el platillo. En el creador cada quien lo pone o quita (Platillos → Botón: Sin botón, Con el +, − 0 +, Con letras).
- Reglas: nada elegido al entrar; tocar otra vez lo elegido lo QUITA; cada nota es SU renglón (`guarda`, `bas(k)`, `num(id)`); nada se vuelve a dibujar completo (`morf`); sin animación de entrada ni nada que se mueva solo; lista con rebote; nada vuela al carrito; en ningún lado se pone gris lo de atrás.
- Carrito de cada quien → "Realizar pedido" → `V.caja` Terminar y pagar → `V.pago` → `V.pagar`: desde Terminar y pagar TODOS iguales, blancos (`.kx`), letra 500, sin contornos ni cajas; solo Fotos e historias (`KIG`) conserva sus colores. Los datos de tarjeta, efectivo o transferencia van hasta el final. La tarjeta de prueba nunca se manda ni se guarda.
- "A domicilio" / "Paso a recoger". La hora solo al recoger. Link = domicilio o recoger; QR de mesa (`?mesa=4`) = comer aquí.
- Calle Brava: fondo NEGRO en todo el menú; lo único blanco es lo de EatShop (`CLARO`). Sin barra amarilla de la orden abajo (la quitó): al carrito se entra con "Mi orden", arriba.
- **El lápiz** (`.du-di`, `duDi…`), para las PLANTILLAS: el menú se hace chico y el panel va a la derecha (Agregar | Banner | Texto | Letras | Colores). Texto → Estilo y efectos; foto → Ajustar foto (filtro, esquinas, acercar, mover); lo agregado → Fondo y espacio (paneles de `DU_DI_SUB`). Se guarda por diseño en `mesa_du_menus` (`t i c s f x b`). Gris solo lo que no se edita. Restablecer pregunta antes. Un diseño nuevo TIENE que llevar `ZV`.
- Si cambias algo en `menus/`: `python3 marca/creador/versiones.py` pone todos los `?v=`.

## El creador de menús (`vendo-crea.js` / `.css`, vista `creador`)
- Como Canva pero de menús. Se empieza eligiendo un **ESQUELETO** (`czEq` en vendo-crea.js), 18 totalmente distintos (5 son la ESTRUCTURA, sin su diseño, de los menús hechos a mano: Tarjetas anchas = Calle Brava, Foto por categoría = Aurelia, Uno por uno = Brota, Círculos que se deslizan = Café Lunar, Arma tu pedido = dulce lío; Hanami ya era Cuadros por categoría): el primero es **Lista** y el último **Clásico** (en lugar de "En blanco", que ya no existe); Clásico y **Estilo redes sociales** son IGUALITOS a d28 y d11 pero con todo movible. En las portadas (`menus/t/e0…e17.webp`) lo ÚNICO real son las fotos: NADA de letras ni iconos, solo barras y cuadritos negros, grises y blancos. Por dentro NO se inventan nombres: Título, Subtítulo, Texto, Producto 1, Descripción (al cliente no le salen). Al regresar, la lista queda donde estaba (`cz.esqY`). Si cambias un esqueleto o cómo dibuja el motor: `node marca/creador/esqueletos.js` (las vuelve a tomar y pone `CZ_TR`) y súbeles el `?v=` en `czPo`. NADA de azul. Al elegir sale **"Armando tu esqueleto"** segundo y medio (`czEsqElige`, `.cz-ar`): esas mismas piezas vuelan a su lugar. **De ejemplo / mis productos** (`czPlatos`, `g.mp`, juegos en `menus/crea-ej.js`): abre con los de ejemplo y así NO se edita (`CR.quieto`); abajo sale el aviso con "Cambiar a los míos" (o "Agregar productos" si no tiene). Ya con los suyos se edita y "Ver ejemplo" regresa. Los clientes SIEMPRE ven los del negocio. Lo ÚNICO que no se edita suelto: categorías, productos, nombres, precios y su orden (vienen de Productos).
- **TODO lo demás va SUELTO**: redes, logo, buscador, horario, mapa, carrito, pagos… son piezas `{t:'w',k}` (`WD` en crea.js, `CZ_PZ` en Elementos): se mueven a donde sea, se agrandan, se giran y se quitan. Una sección armada que se agrega, o un diseño de antes, se suelta solo (`libera` en crea-ed.js). Solo `libre`, `prods`, `cats` y `top` son secciones. La **Barra de abajo** (`nav`) crea sola las hojas Buscar y Perfil (`CR.hojasDe`, `HOJAS`), que se editan igual que el menú.
- **El marco** (nada de azul): línea fina, X arriba a la izquierda (quitar), girar arriba a la derecha y flecha de 2 puntas abajo a la derecha. Tocar afuera SOLO lo suelta. Quitar lo último de una sección la quita.
- **Entra de ABAJO hacia ARRIBA** completa y blanca (`du.vert`) y se va por donde vino. **Regresar** (`czRegresa`): si venías de armar un esqueleto, al de elegir esqueleto (lo cambiado queda en Mis diseños y el siguiente es OTRO diseño); si venías de Diseños, a Diseños. La X de elegir esqueleto va a Diseños y NO guarda nada (`cz.nuevo`, `cz.cam`); se guarda hasta que de verdad se le cambia algo. El ojo NO lleva "Usar".
- **Iconos de LÍNEA** como los de las 3 rayitas (`CZ_IL`, Phosphor regular); los negros rellenos no le gustan. Foto vacía = blanca con filito y su icono, nunca azul.
- **Nombres de categoría largos** (`caben`, `cabeZ` en crea.js): debajo de una foto redonda, si alguno no cabe no sale NINGUNO (opción "Nombres"); en cuadros grandes la letra se achica. Categoría sin foto = dibujo de comida según su nombre (`CAI`).
- Lo que el negocio no llenó ("Escribe aquí", fotos vacías, redes sin usuario) se ve claro en el editor y al cliente no se le enseña ni le deja hueco (`vacio`, `sinHueco`).
- Se guarda en `mesa_du_creados` `[{id,n,m,d}]` (`czTodos`, `czGuarda`); `d` es el documento (`limpiaDoc` en crea.js lo revisa; lo fijo en la pantalla va en `p.menu.e`). Las fotos suben a su nube (`czNube`); en memoria van con una seña corta (`cz.fo`).
- `menus/crea.html` dibuja el menú: `formas.js` (letras, formas e iconos), `m.js`, `crea-ej.js` (platillos de ejemplo), `crea.js` (motor: `SEC` secciones, `WD` piezas, `DIS` acomodos de platillos, `EF`, `FIL`, `PAT`), `crea-ig.js` (historias, publicaciones, nota ahí mismo, carrito como plática, Buscar), `crea-ed.js` (tocar, mover, agrandar, girar, guías, capas) y `crea-p.js` (portadas, promos, paletas). `window.CR` es lo que usa la app. Todos comparten nombres: una `const` repetida entre ellos deja el editor cargando para siempre. Iconos de línea del menú: `marca/creador/lineas.py`.
- Abajo los temas; al tocar algo salen SOLO sus opciones y cada una abre un panel corto (`CZ_P`, `CZ_H`). Nada acumulado. El texto se escribe ARRIBA (`.cz-e`) para que el teclado no mueva la página. Atrás cierra primero lo abierto (`czCierraAlgo`).
- Las miniaturas (Mis diseños) son el menú de verdad en Shadow DOM (`czMini`, `czTarjeta`), nunca un `<iframe>` por tarjeta.
- **Para después** (lo dijo él): compartir diseños y la sección de la comunidad; diseños para banners y anuncios. Los 3 puntitos de Mis diseños y los del creador tienen "Usar este diseño".

## Apagado por ahora (no lo enseñes)
- Apps de delivery: `window.VP_APPS_ACTIVO = false`. Cobro con NFC: `window.VP_NFC_ACTIVO = false` (falta que Stripe active `card_present`).

## Pendientes
- Extras de los productos y QR de mesa en los diseños nuevos. Semana gratis también en Google Play (él crea la oferta; quitar `!window.PlayPay` de `duPrueba` y comprar con `offerToken`). Claves de Google y Facebook. Dominio eatshopoficial.com. Un abogado para Términos y marca.

## Más avisos técnicos
- **CloudLive**: cada aparato avisa por broadcast `vendo-datos-<uid>` qué claves cambió; `user_data` no está en Realtime. `LIVE_SKIP` deja fuera lo que tiene su propio canal.
- Nada espera a internet sin límite (`conLimiteCloud`): cerrar sesión, entrar y subir.
- `content-visibility:auto` nunca en filas o tarjetas que se ven al entrar.
- El mapa nace quieto hasta que lo tocan (`.md-map-lock`).
- La app se dibuja UNA vez al final (`vp-arranque-fin`); no pongas scripts después ni `<style>` al final.
- Términos y Aviso (`vendo-legal.js`, por país): si cambia lo que hace la app o los datos que pide, actualízalos. Sin decir que antes se llamaba de otro modo.
- Fotos en la nube (bucket `fotos`) y miniaturas `vpThumb`; `duAdelanta` las hace con la app quieta.
