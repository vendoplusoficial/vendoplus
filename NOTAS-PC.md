# Notas de la computadora y la tablet (diseño ANTIGUO)

**Solo sirven si el usuario pide algo de PC o tablet.** En celular NADA de esto aplica: ahí manda `CLAUDE.md`. No copies de aquí
ningún diseño para el celular. Donde dos notas se contradigan, gana la de fecha más nueva.

## AJUSTES EN PC = LISTA A LA IZQUIERDA | LO DE ADENTRO A LA DERECHA (15 dic 2026, lo pidió el usuario: "como productos")
- Solo PC (`ajEsPC`). **IGUAL que Inventario** (lo pidió el usuario comparando capturas): una tarjeta `.invm.aj`
  ("Ajustes" + nombre del negocio arriba), a la izquierda Membresía y renglones `.invm-cat` **SIN iconos** (flechita,
  nombre y rayita azul en lo elegido, títulos de grupo en mayúsculas gris; `ajListasHTML(filas, true)`), a la derecha
  `.invm-prods.aj-der` con `#ajPane`. Cada lado con su scroll; la página no se mueve. En PC se suman "Mi perfil"
  (`openEditProfile`) y "Asistente" (`ajAsistente`, abre encima; así vendo-mascota.js no lo pega afuera de la tarjeta).
- Lo de la derecha son las hojas de siempre: `openModal` las pinta en `#ajPane` (no encima) cuando Ajustes de PC está a
  la vista, no hay otra hoja abierta y la llamada viene de elegir a la izquierda (`ajLlenando`) o de un toque DENTRO del
  panel (`ajToqueEn`, 2.5 s). Así Premium, Cerrar sesión (`ajSinPanel`) y lo demás siguen abriéndose encima.
  `closeModal` sin hoja encima vuelve a pintar lo elegido (Guardar / Cancelar / Listo). `morphHTML` respeta
  `data-morph-keep` (el panel no se borra al redibujar). Los que repintan su hoja buscan también `#ajPane > .modal-sheet`.
- Celular y tablet: Ajustes igual que antes.

## CLIENTES E HISTORIAL EN PC: SIN CONTORNO, CRECEN CON EL MOUSE (9 dic 2026, lo último)
- Con mouse (`vp-hover-css`): los renglones (`#view .sale-row`, también los de Clientes) y los filtros
  `.mdi-tabs` van SIN contorno gris; al pasar el mouse crecen (renglón 1.015 + sombrita, filtro 1.06),
  como los cuadros de Secciones. Lo pidió el usuario. En celular no cambia.

## GANANCIA NEGATIVA CON PROMOCIONES (9 dic 2026, lo último)
- `computeProfit` restaba TODO el `orderDiscount` (descuento + promoción) aunque los productos no tuvieran
  precio de producción: con un 2x1 de papas sin costo salía la ganancia en negativo ("perdí ganancia").
  Ahora el descuento solo se resta en proporción a lo que SÍ tiene costo (`conCosto / base`); si nada
  tiene costo no se resta nada. Los abonos nunca entraron en la ganancia.

## PANTALLAS DE USUARIO EN PC (9 dic 2026, lo último)
- Nuevo usuario, Nuevo mesero/cocinero/cajero (Comandas), Editar usuario, Usuario y Permisos (`.cmf`, van
  en el body, FUERA del zoom de la app) salían enormes en PC. Ahora en PC `.cmf-top-in`, `.cmf-in` y
  `.cmf-foot-in` llevan `zoom:var(--z)` (final de `vendo-comandas.css`); el formulario (`.usd-form`) va en
  dos columnas: Datos | Acceso y Permisos (1040px), y los botones de abajo a la derecha, tamaño normal.
- El menú de Área / Cargo (`ufMenuAbrir`) toma el zoom del botón (`currentCSSZoom`) y divide sus medidas.

## COBRAR PEDIDO: CONTORNO VERDE AL ELEGIR (9 dic 2026, lo último)
- **Fiado sin el aviso "Se anota en la cuenta de…"** (PC y celular, lo quitó el usuario). Si no hay cliente
  sigue el de "Elige a quién le fías".
- "Total a cobrar" (PC) SIN fondo gris ni contorno (`.pay2 .p2-l1 .p2-due`).
- Método de pago y Tipo de servicio: lo elegido lleva el **contorno VERDE `#16C15B` delgado (1px)** (antes azul), fondo
  verde clarito `#E5FAEC` y letra `#0FA84C` (lo pidió el usuario); los billetes rápidos de Efectivo recibido (Exacto, $…) NO se marcan (`.quick-cash .filter-chip.active`) (`.pay2 .opt-card.active`). Se probó la bolita verde y el usuario pidió regresar al contorno. PC y celular.
- **En PC lo elegido va SIN fondo verde**: blanco, contorno verde delgado y letra verde. SIN puntito (se probó
  y el usuario lo quitó). En celular sigue el fondo verde clarito.
- Tipo de servicio del mismo tamaño que Método de pago: 4 por fila en ≥700px (`vendo-mesas.css`).

## "VENTA REALIZADA": TARJETA COMO SIEMPRE, NUEVA VENTA VERDE, SIN MENSAJITO (9 dic 2026, lo último)
- Se probó a pantalla completa en PC y **el usuario pidió regresarla** a la tarjeta de siempre. No la cambies.
- **"Nueva venta" VERDE `#16C15B`**: el botón lleva la clase `.cobrar` (verde con `!important`), no azul.
- **Sin el aviso "Venta N cobrada"** al cobrar (`confirmarCobro`); "Pedido … cobrado" solo sale cuando el cobro
  fue automático (sin pantalla, `soloAviso`).

## EXTRAS, EXISTENCIAS Y TAMAÑO CON SU DISEÑO ORIGINAL (9 dic 2026, lo último)
- "Agregar extras y recomendaciones", "Llevar el conteo de existencias" y "Vender por tamaño" regresaron
  a su renglón ORIGINAL (lo pidió el usuario): `toggle-row` + `acc-ico green` (icono `boxes`) +
  `acc-label` + `acc-sub` (extras: lo que tiene o "Todavía no agregas nada"; existencias: "Descuenta lo
  que vendes…"; tamaño: "Cada tamaño con su propio precio.", sin el "Por ejemplo"). A todo lo ancho.
  Manda sobre la nota de "Opciones avanzadas limpias" SOLO para esos 3 (el combo sigue igual).

## LAS PROMOCIONES YA SE COBRAN (9 dic 2026, lo último) — manda sobre "todavía NO se cobra/aplica"
- Motor único `promoCalc(lines, ymd, list)` (junto a `promosList`): por producto la MEJOR de sus promos
  (2x1/3x2 = de cada 2 o 3 piezas enteras la más barata gratis; o % en productos) y luego, sobre lo que
  queda, la mejor de "Descuento en todo" (%) o "en dinero" ($) si llega a la compra mínima. Solo vigentes
  (fechas y no pausadas). Nunca dos promos en el mismo producto ni dos del pedido completo.
- **POS**: `computeTotals` da `promoDisc` y `promos`; venta libre y precio manual no entran. En el cobro
  sale "Promoción · nombre −$"; la venta guarda `promoDiscount`, `promos` y lo suma a `orderDiscount`
  (así ganancias y reportes lo cuentan). El ticket lo enseña (`ticketTotalsRows`).
- **Tienda digital**: se publican en `promos` (`promosPublicas`, `mesa_promos` entra en `DMR_KEYS`);
  `mdTotals(lines, o)` las aplica en el carrito, el resumen, el WhatsApp y del lado del negocio (con la
  fecha del pedido). Al cobrar el pedido en la caja pasa por `computeTotals`: mismo descuento.
- **Con tarjeta en línea TAMBIÉN** (el usuario pidió tocar Supabase para esto, 9 dic): la función
  `vendo_promo_desc(promos, lines, día)` (mismas reglas que `promoCalc`, día de America/Mexico_City)
  y `submit_menu_order` resta `v_promo` al cobro (`v_charge`), guarda `promoDisc` en el pedido y lo
  regresa como `promo`. Si cambias `promoCalc`, cambia también `vendo_promo_desc`. Solo los pedidos
  pagados en línea de antes (sin `promoDisc`) van sin promoción (`mdSinPromo`, `checkout.sinPromo`).

## FIADO / ABONOS (9 dic 2026, lo último)
- **Sin barra gris abajo en iPhone en TODAS las hojas a pantalla completa del celular**: el fondo oscuro
  (`::before` de `.modal-overlay`) va `display:none` si la hoja no es `.modal-card` ni `.vp-media`.
- **Comprobante del abono** (`openPaymentDetail`): Imprimir, WhatsApp y Listo van PEGADOS abajo
  (`.ticket-actions.cut-actions`, sticky como el corte de caja).
- **"Debe" del abono SIN la tarjeta azul marino**: solo el número grande (`.pay-due.ab-plain`).
- **Los abonos salen en el Historial** (`histAbonos`, `histAbonoMatch`, `renderAbonoRow`): renglón "Abono",
  cliente, fecha, método y monto; al tocarlo abre el comprobante (`openPaymentDetail(id, false, true)`,
  la X y Listo solo cierran). Respetan periodo, búsqueda (cliente) y el filtro de método de pago.

## HORARIO: SOLO SEMANAL Y FESTIVOS (9 dic 2026, lo último) — manda sobre la nota de las 3 pestañas
- Se quitó la pestaña **"Cerrar por fechas"** (y `bizCierreAgregar` / `bizCierreBorrar`; `HRS_TABS` = semana,
  festivos). Los `closures` que ya existían siguen contando hasta que pasan (`bizCierreEn`).
- **Sin cuadros a la derecha**: ni "Tu horario" / "Abierto ahora" (semanal) ni "¿Cómo funciona?" (festivos);
  `.hrs-side` se borró y `.hrs-wrap` es de una columna.
- **Al cambiar de pestaña en Horario** todo el contenido se desliza JUNTO de lado (48px, 340 ms); sin los
  renglones entrando uno por uno (eso sigue solo en Promociones). En `promoInk` (`hrs`).

## EXTRAS Y RECOMENDACIONES EN PC: VISTA PREVIA PEGADA A LA IZQUIERDA (9 dic 2026, lo último)
- Se probó quitar la vista previa y **el usuario la pidió de regreso**, pero **pegada a la izquierda**
  (392px) y las otras dos columnas ("Agregar" | "Lo que ya agregaste") repartiéndose TODO el ancho
  que sobra (`.pmf-grid.is-combo{ grid-template-columns:392px minmax(0,1fr) minmax(0,1fr) }`). No la
  vuelvas a centrar ni a quitar.
- **Al entrar a Extras el fondo blanco (`.pmf`) aparece de una vez** y solo suben `.pmf-top`, `.pmf-grid` y
  `.pmf-foot` (en celular el pie no se mueve). Si `.pmf` se desvanece se ve la pantalla de atrás (pasó en PC).
- **Títulos de las tarjetas de Extras SIN iconito** (lista, +, estrella, palomita): se borró `.pme-badge`. Lo pidió el usuario.
- **Barritas de scroll delgadas** en las listas de Extras (`.pme-pick-list`, `.pme-fill-list`): `scrollbar-width:thin`
  y color `#D7DBE0`, igual que Inventario de PC (lo pidió el usuario).
- **Al agregar una opción, extra o recomendación, la vista previa se desliza sola hasta lo nuevo**
  (`pmPrevVer(k)`, secciones con `data-k` g / x / r, `scrollIntoView` al centro, suave). Al quitar no se mueve.

## EXTRAS, RECOMENDACIONES Y COMBOS DEL PRODUCTO (9 dic 2026)
- En el formulario de producto (dentro de Opciones avanzadas), **arriba de Existencias**:
  "Combo" → apagador "¿Tu producto es un combo?" (ver nota de arriba; lo de "Arma tu combo" de esta
  sección YA NO aplica) y "Extras y recomendaciones" → botón "Agregar extras y
  recomendaciones". **SIN apagadores** (9 dic, lo pidió el usuario): los botones siempre a la vista y
  se activan solos si tienen algo adentro (`pmLimpio`: `on` = tiene productos/opciones). Cada botón abre
  una **pantalla aparte** (`pmOpen('combo'|'mods')`, `#pmFull`, clases `.pmf*`, estilos `vp-mods-css`):
  en PC a la izquierda la vista previa de cómo lo ve el cliente al tocar el producto (tipo Rappi,
  `pmPrevHTML`, se puede tocar) y a la derecha lo que se agrega; en celular sin vista previa.
- **Todo sale del CATÁLOGO** (9 dic, lo pidió el usuario): opciones, extras, recomendaciones y pasos
  del combo se eligen con el buscador de productos (`pmAbrirLista` / `pmPickerHTML` / `pmToggle`, claves
  `g<i>`, `x`, `r`, `c<i>`); a cada uno se le pone cuánto se suma (+$; el extra empieza con el precio
  del producto). **En la vista previa TODO va en cuadritos chicos iguales** (4 por fila, `.pmv-t`): foto
  cuadrada, abajo nombre y precio. Elegido = borde negro y palomita; los extras llevan "+" o el número.
  **Combo = SOLO la lista de productos que incluye** (sin pasos, sin nombre de paso, sin "¿Cómo funciona?":
  lo quitó el usuario). Tarjeta "Productos del combo" + "Elegir productos del combo"; **NO se muestran en cuadritos**: se
  escriben solos en la **Descripción** (`pmComboDesc`: "Incluye Papas, Refresco y Aros."), reemplazando lo
  que había, solo cuando cambia la lista (`pfCombo.sig`); luego el usuario la puede editar. Descripción hasta 200. Combos viejos con `steps` se juntan solos en `items` (`pmInit`).
  **Arma tu combo en PC = 3 columnas** (`.pmf-grid.is-combo`): vista previa | "Agregar productos" (catálogo
  siempre abierto, `pmComboAgregarHTML`) | "Productos del combo" (los que ya tiene, `#pmComboLado`). En celular
  van uno debajo del otro.
  **Extras y recomendaciones en PC = también 3 columnas** (9 dic): vista previa angosta (300–360px) |
  en medio "Agregar" con pestañas Opciones / Extras / Recomendaciones (`pmModsTab`, `pmModsAgregarHTML`) |
  derecha "Lo que ya agregaste" (`#pmModsLado`, `pmModsLadoHTML`, se repinta con `pmLadoPaint`).
  **Las OPCIONES PARA ELEGIR se ESCRIBEN** (opción + "+$", `pmOpcAgregar`; **sin nombre de grupo**, lo quitó
  el usuario: todo va en un solo grupo "Elige una opción") y en la vista previa salen como **rectángulos** con bolita y el precio a la
  derecha (`.pmv-r`). **Extras y recomendaciones SÍ se eligen del catálogo** y salen en cuadritos CHICOS
  (4 por fila en la vista previa angosta).
  **Sin "Obligatorio", sin azul** (iconos en gris `#F1F3F5`), **fondo blanco** y foto grande (cuadrada) a
  la izquierda. El botón "Agregar · $" de la vista previa usa el color de la Tienda digital (`pmColor`).
- **La vista previa de PC (`pmPrevHTML`) es IGUAL a la hoja del cliente** (9 dic): mismas clases
  `dm-pd-*` / `dmo-*` dentro de `.pmv.dmx` (390px): foto, nombre y precio "c/u", descripción,
  categoría, opciones, extras, "Te recomendamos", Instrucciones especiales y abajo cantidad +
  "Agregar · $". Se puede tocar (`pmSel`, `pmSelN`). **En celular NO hay vista previa** (lo pidió).
  **Las pantallas en celular se quedan como estaban** (se probó otro diseño y el usuario lo rechazó).
  Lo que cambió es el **ACCESO** en el formulario: "Arma tu combo" y "Agregar extras y
  recomendaciones" son renglones IGUALES al de Existencias (`toggle-row` + `acc-ico green` +
  `acc-label`/`acc-sub`), con flechita en lugar del apagador (`.pm-open`, `.pm-open-chev`).
- **Con Arma tu combo / Extras abierta, el formulario de atrás se esconde** (`body.pmf-on` →
  `#modal-layer .modal-overlay{visibility:hidden}`): en iPhone se asomaba su "Guardar cambios" verde.
- Se guarda en el producto: `p.mods = {on, groups:[{id,name,opts:[{id,name,price}]}], extras:[{id,pid,price}], recos:[pid]}` y `p.combo = {on, items:[{pid}]}`
  (`pmLimpio` al guardar quita lo vacío). Los 4 iconos del formulario (Es un combo, Arma tu combo, Personalizar,
  Agregar extras) llevan el de los 3 cuadritos `boxes`, igual que Existencias (lo pidió el usuario). Borradores en `pfMods` / `pfCombo`.
- **YA salen en la Tienda digital** (9 dic 2026): `mdPublicMods` los publica en el formato que el
  servidor ya valida (`comboOn` + `comboGroups`: cada grupo de opciones escritas = `{min:0,max:1}`,
  los extras = grupo `ext` con `productId`; `recos` = ids). En la hoja del cliente (`dmModsHTML`,
  `dmPick`, `dmRec`, `dmPdMod`, clases `.dmo-*`) las opciones son rectángulos, los extras cuadritos
  con "+" y "Te recomendamos" cuadritos que se agregan como renglón aparte. La línea lleva
  `combo` (los picks) y `modTxt`; `submit_menu_order` recalcula el precio (también con tarjeta) y el
  negocio lo ve en la nota (`mdiBuildFromCart`, `mdiCleanLine`, `mdiRepriceLine` + `mdPicksExtra`).
  Supabase NO se tocó. **Nueva venta (POS) todavía NO aplica extras.**
  **Hoja del producto del cliente (9 dic, lo pidió el usuario):** a PANTALLA COMPLETA (`.dm-overlay.is-full`,
  contenido centrado a 680px, "Agregar" pegado abajo); lo elegido en VERDE (`var(--whatsapp)`, el mismo
  del botón Agregar), SIN contorno: opciones = solo la bolita verde; extras y recomendaciones = numerito
  verde arriba (`.dmo-t-n1`) y "+" abajo: tocar el cuadrito suma 1, tocar el número quita 1 (`dmXq`,
  `dmRec(id, ±1)`, `dm.pd.xq`). "Sin categoría" en gris (`.dm-pd-cat`, sin puntito).
  Como el servidor no deja repetir una opción, cada extra se publica en `MD_EXT_COPIAS` (9) copias
  (`id`, `id~2`…) y la cantidad = cuántas copias se eligen (`dmBaseId`).

## PORTADAS DE PREMIUM SIN SALTO NI RECORTE + BOTONES DE ACTIVAR AZULES (8 dic 2026)
- **Sin salto:** `fitCm` (vendo-comandas.js) mide como si `#view` ya hubiera terminado su entrada
  (`vpEntrada`): adelanta un instante la animación, mide (`fitCmYa`) y la regresa. Antes medía a
  media subida, achicaba la foto y a los 450 ms la volvía a agrandar. El piso también cuenta los
  botones de abajo del celular (`#vpDockApps`, `#vpDockGear`).
- **Sin recorte en celular:** la foto vertical (2:3) va SIEMPRE completa (`object-fit:contain`);
  se quitó `--cm-ar`, que la estiraba a lo alto en celulares altos y le cortaba los lados.
- **Botones de activar en AZUL `#1A73E8`** (PC y celular): "Activar Premium" (`.cm-promo-btn`,
  `.vp-pt-btn`), "Activar Tienda digital" (`.md-intro-go`, `.md-green`), "Contratar" de Premium
  (`.vp-pl-btn`, banner `.vp-prf-banner`) y "Contratar Premium" de Estadísticas. Clase `.vp-azul`.

## FICHA DEL CLIENTE A PANTALLA COMPLETA (16 dic 2026, lo pidió el usuario: "ponla bonita y a pantalla completa, ordenada y que se entienda")
- `openCustomer` ya no es la hojita centrada: abre con `sheetClass:'vp-cust'` y la hoja **llena la pantalla**
  (`.modal-sheet.vp-cust`, sin esquinas ni sombra). Estructura `.cfx`: encabezado fijo (X, círculo con las
  iniciales, nombre y "Última compra … · N ventas") y, abajo, el cuerpo.
- **En PC dos columnas** que llegan hasta abajo y **cada una se desliza por dentro** (la página no se mueve):
  izquierda el **saldo grande** (verde al corriente, ámbar "Te debe", azul "Tiene a favor") con "Registrar abono",
  los tres cuadritos (Compras / Ha comprado / Abonos), **Venderle** y **Estado de cuenta**, y los datos de
  contacto en una tarjeta de renglones (WhatsApp se toca y abre el chat); derecha **Movimientos agrupados por mes**
  ("ESTE MES", "NOVIEMBRE DE 2026"…). **Editar** y **Eliminar** van arriba a la derecha.
  Encabezado y cuerpo comparten `max-width:1240px` para que todo cuadre.
- **En celular** va en una sola columna y se desliza completa (el encabezado se va con ella, como el resto de la
  app); **Editar y Eliminar bajan al final** (`.cfx-acts-cel`). El aire de los lados lo pone la hoja: dentro
  `--cfx-side:0`, si no se doblaba.
- Se borraron `.cust-info` y `.cust-balance` (y las 5 reglas de `vp-cel-original` que las pintaban): ya no existen.
  `.cust-av`, `.cust-row` y `.mov-*` sí se quedan (los usa la lista de Clientes y Caja).

## PC SIN BARRA LATERAL (7 dic 2026, captura del usuario) — manda sobre todo lo de abajo
El usuario mandó otra captura y pidió "igualito", solo PC (celular y tablet no cambian):
- **Ya no hay barra lateral en PC** (`.bottomnav{display:none}`, `.app` de una columna:
  `"topbar" "view"`). Las secciones se abren con el **botón de cuadritos abajo a la izquierda**
  (`#vpDockApps` → `#vpAppsPop`, cuadros de 3 en 3 armados con los MISMOS `.navbtn` de la barra,
  respetando los escondidos y su orden) y **Ajustes con la ruedita abajo a la derecha**
  (`#vpDockGear`). Script `vp-dock`, estilos `vp-dock-css`.
- **Aire a los lados**: `--pc-side` (5vw / zoom) en encabezado, pantalla, pedido y botones de abajo.
  `--pc-dock` (96px) es el espacio que se les deja libre abajo.
- **Campana de notificaciones** (`#vpBell`, junto al usuario, puntito rojo) → `#vpNotifPop`:
  pedidos nuevos de la Tienda digital (`mdiCounts`), corte de caja pendiente (`cashIsStale`),
  productos agotados y con poco stock (`stockInfo`). El puntito se revisa al redibujar y cada 6 s.
- El usuario va en **cuadrito gris de esquinas redondas** (58px, `#F1F3F5`).
- **Nueva venta**: "Venta libre" con etiqueta y texto dentro del buscador (`.tb-libre`; en celular
  sigue el lápiz solo), **pastillas en UN renglón que se desliza de lado** (la ruedita del mouse
  las mueve), **5 productos por fila**, títulos de categoría 22/800 con "Todos", y el Cobrar del
  pedido vacío va verde lleno (sin transparencia). La `.sale-panel` deja pasar los clics fuera
  de su tarjeta (`pointer-events`): si no, tapaba la campana y al usuario.
- **Después (mismo día):** el nombre de la sección (`.vp-topname`) va **más chico que VendoPlus**
  (24/700 vs 31/800). El usuario va en **CÍRCULO** con su foto o el monito (`.av-ico`), **nunca la
  letra** en PC (en celular sigue la letra). **"<" para regresar** (`#vpBack`, junto al nombre
  de la sección, en todas): lleva una pila de secciones (`verVista` / `vpRegresar`, usa el mismo
  `.navbtn` para que Comandas y Stripe abran bien); en Nueva venta sin historial no sale.
  **Los cuadritos abren una PANTALLA COMPLETA** (`#vpAppsPop`): "VendoPlus | Secciones", la X, y
  los cuadros centrados de 150px (3 por fila si son 9 o menos). **Ajustes** va centrado a ~920px.
- **Después (mismo día, otra vez):** el **"<" SIEMPRE regresa a Nueva venta**, esté donde esté
  (ya no hay pila de secciones; en Nueva venta no sale). La pantalla de **Secciones** ya NO lleva
  "VendoPlus | Secciones" ni "¿A dónde quieres ir?": solo la X arriba a la derecha y los cuadros,
  y **ninguno se marca en gris** (se quitó `.vp-app.is-on`).
- **Tienda digital sin título doble** (`#view .mdx-head h1.page-title` oculto en PC; la ruedita se
  queda). **Franja blanca abajo** (`.app::after`, alto `--pc-dock`, z 39): lo que se desliza
  (Inventario…) pasa por debajo y no tapa el cuadrito ni la tuerca.
- **Buscador de Nueva venta (PC) SOLO para buscar**: la barra blanca ya no envuelve los botones.
  Escanear, Venta libre y el **lugar de Mesas** (`.vp-floor-placeholder`, vacío si no hay mesas
  abiertas) van afuera, a la derecha, como botones blancos aparte de 60px.
- **Botones que crecen al pasar el mouse, como Mac** (`<style id="vp-hover-css">`, solo mouse +
  ≥900px, respeta "menos movimiento"): `.btn`/pastillas 1.04, botoncitos de icono 1.1, cuadritos de
  abajo 1.12, cuadros de Secciones 1.06, productos 1.03; al apretar .97. Curva suave
  `cubic-bezier(.2,.8,.2,1)` 280ms, SIN rebote. **Cambio de sección más fluido**: `vpViewFade`
  ahora es 380ms (aparece, sube 14px y crece de .985), y Secciones abre con los cuadros
  apareciendo uno tras otro (`vpAppsToggle`). Sigue sin animación en Safari y en celular.
- **Con el mouse los botones YA NO se ponen grises ni más oscuros** (el usuario no lo quiere): se
  borraron los `:hover`/`:active` que cambiaban el fondo (`.btn.*`, `.tool-btn`, `.icon-btn`,
  campana, cuadritos, `.vp-app`, pastillas, `.acc-row`). La única respuesta al mouse es crecer.
  No vuelvas a poner fondos de hover.
- **Inventario en PC = categorías | productos** (como el gestor de menú de Rappi, con el diseño
  de VendoPlus; `invMenuHTML`, `invCatPick`, `invAddProduct`, estilos `.invm-*` en `vp-dock-css`).
  Tarjeta "Tu catálogo" con buscador; a la izquierda las categorías (rayita azul en la elegida,
  numerito, lápiz para editar, "+ Agregar categoría" al final) y a la derecha los productos de la
  elegida (foto, nombre, precio, interruptor, existencias, editar, borrar y "+ Agregar producto",
  que ya abre el formulario con esa categoría). Sin productos ni categorías sale **"Sin categoría"**
  elegida. Al buscar, la derecha muestra los resultados de todas. Reemplaza en PC la tabla del
  1 dic (que sigue para tablet). En celular nada cambió.
- **Después (mismo día):** en Inventario de PC ya NO van los botones "Categorías" ni "Agregar";
  **solo "Escanear"**, junto al buscador de la tarjeta (`.invm-scan`, abre `vpIaAbrir`).
  "Sin categoría" sale solo si algún producto no tiene categoría (hasta abajo) o si no hay
  ninguna categoría. **Productos de ejemplo borrados**: `vpQuitarEjemplos()` (al dibujar
  Inventario y Nueva venta) quita los productos con `demo` (los que nunca se editaron) y las
  categorías de ejemplo que se queden vacías. **El deslizamiento trabado** era el escucha de
  `wheel` en TODO el documento sin `passive` (para las pastillas): ahora va solo en la fila de
  pastillas (`engancharRueda`). No vuelvas a poner escuchas `wheel`/`touchmove` no pasivos en
  `document`. **Agregar/editar producto en PC entra suave** (`vpPfIn` + `vpPfUp`: aparece y la
  foto y los campos suben uno tras otro; al salir se desvanece en .2s).
- **Después (7 dic, otra vez):** **Editar categoría lleva "Eliminar categoría"** (rojo, debajo de
  Guardar; en PC y celular). Desde Inventario de PC la hoja de categoría se abre sola
  (`openCategoryForm(id, true)` → `catFormDesdeInv`): al cerrar, guardar o eliminar regresa a
  Inventario (`catFormSalir`), no al administrador de categorías; una categoría nueva queda elegida.
  **Al guardar un producto en Inventario de PC** se elige su categoría y la vista baja hasta él y
  lo ilumina en azul un momento (`invLocalizar`). **Deslizar más fluido:** `.invm` ya NO lleva
  `overflow:hidden` (recortar la tarjeta alta con esquinas obligaba a repintarla), renglones con
  `contain:layout style`, y mientras se desliza `.invm.vp-deslizando` quita `pointer-events`
  (escucha `scroll` pasiva). No regreses el `overflow:hidden`.
- **Después (7 dic, otra más):** en Inventario de PC **la página ya no se desliza**: la tarjeta
  llega hasta abajo y **categorías y productos tienen cada uno su propio scroll** (como Nueva
  venta: `.app` a la altura de la pantalla con `:has(.invm)`). Al redibujar se conserva dónde iba
  cada columna; al elegir otra categoría los productos empiezan arriba (`invProdsArriba`).
  **"Eliminar categoría" va BLANCO como "Guardar cambios"** (`.btn.white.cf-del`), solo el botecito
  en rojo. Se probó rojo lleno y al usuario le pareció feo; tampoco quiere las letras en rojo.
- **Después (7 dic):** el **cuadro de color** de la categoría va sin contorno negro (`#cfColor`,
  PC y celular). **"Cerrar" del Detalle de venta va BLANCO** (`.btn.white`). **Comandas en PC
  más chica**: fotos de máx. 440px de alto (`data-max` 440, antes 1400), sin el título
  "Comandas" repetido (`.sth-tit` oculto en PC) y el **apagador dentro de "Tu equipo"**, junto
  a la pastilla. **Stripe en PC (ya enlazado) abre DIRECTO las finanzas** (`stAbrir` →
  `stOpenFinanzas`), sin la portada de las dos tarjetas; en celular sigue la portada.
- **Pagos de Stripe en PC (7 dic):** UNA sola columna; cada pago es un renglón a todo lo ancho
  (pedido, fecha y hora, tarjeta, estado, monto, flechita). **Al tocarlo se abre a PANTALLA
  COMPLETA** (`stFinPagoFull` / `stFinPagoCerrar`, `#stpFull`, clases `.stpf*`): "<" arriba a la
  izquierda, a la izquierda el monto grande con fecha y tarjeta, a la derecha tarjetas de Pago,
  Fecha, **Pedido de la Tienda digital** (cliente, teléfono, servicio y productos, si el pedido
  con ese código está en `MDI`) y Stripe; **"Devolver pago" (blanco) abajo a la derecha**. Se
  probó desplegarlo abajo y flotando encima, y el usuario pidió pantalla completa. Atrás del
  navegador y Esc la cierran sin cerrar Stripe (el popstate de finanzas revisa `history.state.stf`).
  En celular los renglones siguen igual (tocar = devolver).
- **Stripe SIN ROJO (7 dic):** en Historial los montos negativos, su iconito (`.stf-ico.out`) y las
  pastillas `.stf-pill.bad` van en negro/gris como lo demás. El usuario no quiere rojo ahí.
- **Menos negro (7 dic):** al usuario no le gusta que domine el negro.
  · **Elegir usuario y NIP (PC):** el usuario va con el **monito gris** (`userPickAvatar`,
    `.up-avatar` gris `#F1F3F5`), no el círculo negro con la letra (en celular sigue la letra);
    los **puntitos del NIP en gris** `#9CA3AF` y el **"<" en la esquina de arriba a la izquierda**
    (`.auth-plain > .auth-top` absoluto en PC).
  · **Caja pendiente o cerrada en Nueva venta (PC):** NO sale el Pedido de la derecha, solo el
    aviso para hacer la caja (`cajaBloquea()` mira si `#view` trae `.cc-empty`).
  · **Pedido de PC:** Subtotal y Total van **pegados arriba de "Más opciones"** (`.totals` con
    `margin-top:auto`), no debajo de los productos.
  · Dibujos `boxEmpty` / `boxOpen` ("Sin productos aquí"): **13 dic: el "+" va otra vez en un CÍRCULO relleno, VERDE en
    celular y AZUL en PC/tablet, cruz blanca** (`.ill-mas-c`, `.ill-mas-x`).
  · **Elegir usuario (PC):** sin la etiqueta Dueño / Empleado (`.role-chip` oculto) y **3 por fila**
    (`.auth-body` de 560px en `key="users"`).

## BOTONES AZULES Y VERDE VENDOPLUS (7 dic 2026) — manda sobre todo lo de abajo
El usuario pidió: **todos los botones negros → AZUL de link**, la **letra de los botones más
delgada** y **los verdes oscuros → los verdes de antes de VendoPlus**. PC, tablet y Android.
- `--c-graphite` ahora es **#1A73E8** (hover `#1967D2`, press `#185ABC`, `--brand-rgb` 26,115,232).
  Como `--brand`, `--vp-green`, `--sec-*` apuntan a él, todo lo "principal" quedó azul (botones,
  pastillas elegidas, interruptores). `.btn.dark`, la barrita del carrito y los botones que tenían
  `#272B33`/`--c-ink` de fondo también van azules. Donde una nota diga "negro"/"grafito" en un
  botón, ahora es azul.
- **Los botones de COBRAR van VERDES** `#16C15B` (`.btn.cobrar`): Cobrar pedido, "Continuar · $…"
  del carrito y "Cobrar $…" del pedido de PC (también el apagado de $0.00).
- **Letra de botones**: `.btn` en 600 (antes 700) y los botones con 700/800 bajaron a 600.
- **Nueva venta en PC, arreglos (7 dic):** el buscador ya no lleva doble raya (`#view .search-box`
  ahora es `:not(.sale-search)`); la copia de categorías pegada arriba (`.topbar-index`) va
  oculta en PC (salía como franja blanca vacía con raya); el encabezado de PC es blanco sólido
  (sin cristal: se transparentaban las fotos); fotos de producto 16:10, 24px de aire abajo y
  `#view` con `padding-right:434px` para que los productos no se peguen al pedido.
- **Nueva venta en PC: solo se deslizan los productos (7 dic).** En `data-section="sale"` la `.app`
  mide la pantalla (`100dvh / --z`, sin scroll de página) y lo que se desliza es `#view`; el
  buscador (`.sale-tools`) y las pastillas van `sticky` arriba. `saleJumpTo` regresa `#view` a 0.
- **Pastilla "Todos" (solo PC, la primera y elegida al entrar, `saleActiveCat = '__todos'`):**
  muestra todo el catálogo con el nombre de cada categoría (`.sale-sec.is-todos`). Las demás
  pastillas siguen filtrando. El usuario no veía sus otros productos porque solo salía una categoría.
- **Verdes**: `--success` #2F7A55 → **#16C15B**, el texto verde #24603F → **#0FA84C** y el fondo
  `--success-bg` #EEF5F1 → **#E5FAEC** (los de la marca vieja). No regreses el verde oscuro.

## REDISEÑO DE PC SEGÚN LA CAPTURA DEL USUARIO (3 dic 2026) — MANDA SOBRE TODO LO DE ABAJO
El usuario mandó una captura de un POS y pidió **"igualito, cada detalle"**: tamaños de
botones, bordes, sombritas suaves (no todo lleva sombra) y el mismo acomodo, en PC, en
tablet y en Android. Donde una nota vieja diga otra cosa, **gana esta**.

**Lo que quedó (PC, `min-width:1100px` o `min-width:900px` + `pointer:fine`):**
- **Encabezado a lo ancho, arriba de todo**: `grid-template-areas:"topbar topbar" "nav view"`.
  Dice **VendoPlus**, una rayita fina (`.vp-topsep`) y el **nombre de la sección**
  (`.vp-topname`, lo pone `vpTopName()` con el mapa `VP_TOPNAMES`, se llama al final de
  `render()`). A la derecha, **solo el monito**: se escondieron el reloj y el acceso de
  premium del encabezado (el usuario dijo "quita la campanita"), y el `.user-chip` va
  **sin contorno, sin fondo y sin sombra**, con el circulito gris `#E8EAEE`.
  Premium sigue a la mano desde Ajustes ("Ver Premium", `vendo-premium.js`).
- **Dentro de la pantalla ya NO se repite el título** (`#view > h1.page-title` y
  `#view > p.page-sub` van ocultos en PC): el nombre ya está en el encabezado.
- **Barra lateral SIEMPRE abierta en PC** (260px), con nombre e icono. El rielito de
  iconos con las 3 rayitas se quedó **solo para tablet** (`acomodar()` en el script de la
  barra); en PC `.nav-collapse`, `.nav-open-btn` y `.nav-burger` van ocultos.
  Nombres y orden, como la captura: **Ventas, Inventario, Tienda digital, Caja, Historial,
  Graficas, Clientes, Comandas, Stripe, (Apps de delivery) y Ajustes hasta abajo**
  (`data-view` NO cambió: sale, products, menu, cash, history, stats, customers, comandas,
  stripefin, apps, account). El icono de **Ventas es el CARRITO en PC** y el "+" en celular;
  **Ajustes** lleva la ruedita (`gear`). Lo elegido: fondo **gris perla** con la letra en
  negro y en negritas (nada de verde ni de relleno fuerte).
- **Nueva venta**: buscador en **una sola barra blanca** con borde fino y sombrita, la lupa
  a la izquierda y el código de barras / venta libre **dentro**, a la derecha. Las
  **categorías son pastillas** en un renglón (sin "N productos") y **FILTRAN**: en PC
  `saleJumpTo` cambia `saleActiveCat` y vuelve a pintar; `renderSale` deja solo ese grupo y
  los encabezados de categoría van ocultos. En celular y tablet se siguen viendo todas y la
  pastilla desliza hasta su apartado, como siempre.
- **Productos**: tarjeta blanca con borde fino, esquinas 14px y sombrita; **foto arriba**
  (1 : .76), nombre 17/700 y precio debajo. **4 por fila en PC y 3 en tablet.** Se quitó la
  vista de lista de PC (la foto a la izquierda al 50 %) que pedía la nota del 1 dic.
- **El pedido de la derecha es una TARJETA**, no una columna: empieza **debajo del
  encabezado** (relleno de arriba `var(--topbar-h)`), con borde fino, esquinas 16px y
  sombrita, y deja aire a la derecha y abajo. Dice **"Pedido (N)"** con el botecito de
  basura (y el de pausa solo si hay ventas en espera); cada renglón con foto, nombre y su
  importe arriba y la cajita [− 1 +] debajo; luego **Subtotal** (lo agrega `spPiezas` si no
  venía) y **Total**, y el botón **NEGRO "Cobrar $…"** (sin la flechita). Ancho 410px:
  el que se recorre es `#view` (`padding-right`), NO `.app`, para que el monito del
  encabezado se quede hasta la derecha.

**Tokens que cambiaron (PC, tablet y Android):** `--c-graphite` ahora es **#111827** (el
negro de la captura), `--c-silver` **#E5E7EB**, `--radius-btn` 12px, `--radius-card` 14px,
`--radius-chip` 999px (las pastillas de categoría y de filtro son redonditas) y las sombras
`--elev-1/2` más suaves. Buscadores y botoncitos (`.search-box`, `.sale-search`, `.tool-btn`)
van **blancos con borde de 1px y sombrita**, también en celular. El encabezado de PC con
cristal va en blanco (`rgba(255,255,255,.82)`).

**En Android solo se rearmaron los botones** (colores, bordes, esquinas y sombras): la
estructura, el menú de abajo y las pantallas no se movieron, como pidió el usuario.

## SISTEMA VISUAL (2 dic 2026) — manda sobre las notas viejas que dicen "verde"
El usuario pidió un rediseño "premium tipo macOS", **sin verde de identidad**, en PC y celular.
Todo sale de los tokens del primer `:root` de index.html:
- **Paleta:** `--c-white #FFFFFF` (tarjetas/ventanas), `--c-snow #F8F9FB` (fondo general),
  `--c-pearl #F1F3F5` (superficies secundarias), `--c-silver #E2E5E9` (bordes), `--c-steel
  #9CA3AF` (iconos secundarios), `--c-slate #6B7280` (texto secundario), `--c-graphite #272B33`
  (botones principales y lo seleccionado), `--c-ink #111827` (títulos, texto, logo).
- **Dónde las notas viejas dicen "verde"** (botón principal, seleccionado, Cerrar caja, Agregar,
  menú lateral…) **ahora es grafito**; "verde clarito" ahora es **gris perla**. Las variables
  `--brand`, `--vp-green`, `--vp-green-d`, `--vp-soft`, `--sec-*` siguen existiendo por
  compatibilidad, pero apuntan a los tokens grises. No vuelvas a poner verde.
- **Verde solo semántico y apagado:** `--success #2F7A55` / `--success-bg #EEF5F1` para "salió
  bien" (pagado, caja cuadró, listo). Ámbar apagado (`--warning`, `--accent*`) para "atención"
  (poco stock, fiado, pedido nuevo) y `--danger` para errores. WhatsApp ya NO va en verde.
- **Profundidad:** `--elev-1` tarjetas, `--elev-2` hover, `--elev-3` menús/avisos, `--elev-4`
  ventanas; `--lit` es el brillo de arriba en botones oscuros; `--scrim` el fondo de las hojas.
- **Radios:** `--r-xs..xl` (6/8/10/12/16). Botones `--radius-btn` 10px (nada de pastillas en
  botones), tarjetas 12px, hojas 16px. Las pastillas 999px se quedan solo en etiquetas de estado.
- **Movimiento:** `--dur-fast 120ms`, `--dur-base 180ms`, `--dur-slow 240ms`, `--ease-std`.
  Sin rebotes (se quitaron todas las `cubic-bezier(.34,1.56,…)`).
- **Excepción: "Venta realizada" (`vpDoneHTML`) va VERDE y con CONFETI** (el usuario lo pidió de
  regreso): círculo `#16C15B`, "Cobrado $…" en `#0FA84C` y el confeti `.vp-confetti`. Todas las
  ventas (caja, mesas, Tienda digital) pasan por esa pantalla. No lo quites ni lo pases a gris.
- **"Cobrar $…" de Cobrar pedido (`#btnCobrar`) va VERDE** (3 dic 2026): clase `.btn.cobrar`, el
  mismo `#16C15B` de la palomita de "Venta realizada". **"Continuar · $…" del carrito (celular) y
  "Cobrar $… »" del panel de PC van NEGROS**: se probaron verdes y el usuario los pidió en negro.
- La foto de la tarjeta de Tienda digital (`img/premium-menu.webp?v=2`) ya no trae verde: fondo
  gris y los iconos en `#111827`.
- El círculo de "Tu Tienda digital" (link, `mdOpenLinkSheet`) y de "¡Felicidades!" (`mdOpenDone`)
  va en negro (`.mdx-done-ico.md-ink`), no en verde: lo pidió el usuario.
- "¿Cómo vas?" (`statsComparaHTML`): el usuario dijo que la flechita en zigzag sobre fondo de color
  "se veía muy IA". Ahora es una flecha recta ↑ / ↓ (o "—") sobre un cuadrito gris con borde fino;
  solo la flecha lleva el color (verde apagado / rojo). No regreses el zigzag.
- **Cristal (`backdrop-filter`) SOLO en tablet/PC** (barra de arriba en PC, menús flotantes,
  avisos), en el bloque `vp-sistema` antes de `</head>`. **En celular NO**: la app va con zoom y
  el desenfoque le daría capa propia (el brinquito de iPhone) y costaría cuadros en Android
  económicos; allí la barra de abajo usa `--glass-solid` sin desenfoque.
- En PC el fondo general es `--c-snow` y el menú lateral, el panel de venta y las tarjetas van
  en blanco encima (así se nota la profundidad). En celular el fondo sigue blanco.
- **Letra: NO se cambió** (Inter/VPInter, mismos tamaños y pesos; al usuario le gusta así).
  Solo se agregó `font-variant-numeric:tabular-nums` a precios y totales.
- Los interruptores (`.switch`) y `accent-color` van en grafito.
- Se quitaron las franjas de color de las tarjetas de Historial y de los renglones de
  Inventarios (`border-top/left:3px`).

## Tamaño en PC y tablet: como el navegador al 67 % (2 dic 2026)
El usuario tiene el navegador de su PC al 80 % y pidió que todo se viera como si estuviera al
67 % (≈16 % más chico), en PC y tablet, con el mismo diseño. Se hizo con el zoom de la app:
- `--z` en tablet (700–1099 px) pasó de 1 a **.84** (en `pulido-css`) y en PC (≥1100) de .88
  a **.74** (bloque "PC: todo un poco más chico"). Celular sigue en .9.
- Dentro de algo con `zoom`, `vh`/`vw` también se encogen: en reglas de tablet/PC divide entre
  el zoom (`calc(86vh / var(--z,1))`), como ya se hacía con `.app` y `.bottomnav`. Se arreglaron
  las hojas (`max-height`), el corte de dos columnas, el formulario de producto y la pantalla de
  acceso. Comandas en PC sube su tope a `data-max` 1400 para llegar hasta abajo.
- Se borró el bloque viejo `tamano-y-menu-css` de zoom 0.84 / 0.78 (ya no aplicaba).
- El cristal (`backdrop-filter`) ahora solo va con mouse (`hover:hover` + `pointer:fine`): en
  iPad, con la app en zoom, daría el brinquito.
- **PC con mouse: el tamaño sigue a la PANTALLA, no al zoom** (script `vp-escala-pc`, antes de
  `vp-sistema`): `--z = screen.width / 1850` (entre .55 y 1), puesto en `<html>`. Así se ve igual de
  proporcionado en cualquier PC con el navegador al 100 %. El usuario tiene la escala de Windows
  alta (su pantalla mide ~1097 px) y le salía el diseño de TABLET, todo grande.
- Por eso el diseño de PC ya no es solo `(min-width:1100px)`: es
  `(min-width:1100px), (min-width:900px) and (pointer:fine)` (también en los `matchMedia`).
  Las reglas de tablet que terminaban en 1099 px ahora son hasta 899 px, o hasta 1099 solo con
  `(pointer:coarse)`. Tablets táctiles siguen con el `--z` del CSS (.84 / .74).
- Si el usuario pide más grande o más chico en PC, cambia el 1850 (más chico = todo más grande).

## Apps de delivery (Rappi, DiDi Food, Uber Eats): APAGADO por ahora
El usuario pidió ocultarlas "como si no existieran" hasta que contacte a esas empresas.
Todo sigue programado (vendo-apps.js, función `apps-delivery` y tablas `vp_apps_*` en Supabase).
Para activarlas: en `index.html` cambia `window.VP_APPS_ACTIVO = false;` a `true` y sube la
versión de `vendo-apps.js` y `vendo-premium.js` en sus `<script src=...?v=>`.

## Cobro con NFC (Tap to Pay con Stripe): APAGADO por ahora
En `index.html`: `window.VP_NFC_ACTIVO = false;`. **El usuario pidió quitar el acceso**: mientras
esté apagado, en la portada de Stripe **no sale ninguna tarjeta de NFC** (ya no existe la de
"Próximamente" ni la clase `.is-soon`), tampoco el renglón "Cobra con NFC" de la pantalla de
conectar, `stHubIr('nfc')` se sale solo y `stHubView()` manda a `home` si el estado trae `nfc`.
No la vuelvas a mostrar mientras `VP_NFC_ACTIVO` sea `false`.

**Portada de Stripe ya enlazado** (`stHubView`): la tarjeta grande **Pago en tu Tienda digital**
(en celular a todo el ancho) y abajo el **renglón chico de Stripe** (`.sth-row`, con el icono de
Stripe: "Stripe · Saldo, pagos, retiros y devoluciones", abre `stOpenFinanzas`). Se probó hacer
"Ver finanzas" otra tarjeta grande igual y **el usuario pidió regresarla chica con el icono**.

Todo lo demás ya está programado:
- App Android: `NfcCobro.java` (SDK de Stripe Terminal), `NfcSoporte.java` (revisa si
  el celular puede, sin tocar Stripe), `VendoPlusApp.java`, y la sección 10 de
  `vendo-app.js` (que se sale sola si `VP_NFC_ACTIVO` no es `true`).
- Supabase: función `stripe-terminal` (token, intent, revisar, cancelar).

**Antes de encenderlo**, Stripe tiene que activar la capacidad `card_present` en la
cuenta (México está en vista previa pública de Tap to Pay on Android). Mientras no,
el cobro no funciona aunque se prenda el apagador.
Para encenderlo: `VP_NFC_ACTIVO = true` y súbele la versión a `vendo-premium.js`.
Con eso aparece la tarjeta de NFC (primera de las tres), con su pastilla Activo / Desactivado.

## Gráficas de Estadísticas (vz-*)
El usuario pidió gráficas "más profesionales y entendibles" (referencia: dashboards con
donas de colores y barras). Funciones en index.html junto a `statsChartsHTML`:
`vzColumnsHTML` (columnas con eje $, rayas guía, promedio punteado naranja, la elegida o
la más alta en azul fuerte con su monto), `vzDonutHTML` (dona + leyenda con monto y %),
`vzHBarsHTML` (ranking con número, monto y %), `vzRingHTML` (anillo del margen).
- Paleta `VZ_COLORS` en **orden fijo** (azul, naranja, aqua, amarillo, rosa, violeta,
  verde, rojo), validada para daltonismo. No la cicles ni la reordenes; el texto siempre
  en `--ink` / `--ink-soft`, nunca del color de la serie.
- Donas: Cómo te pagaron, Por tipo de servicio, Por categoría (más de 7 → "Otras").
- Tarjetas de arriba (`.vz-kpi`): SIN rayita de color (el usuario la quitó) y con el cambio
  vs el periodo anterior. `statsDelta` ya no pone "igual" ni "nuevo" (el usuario los quitó).
- Las tarjetas de Estadísticas ya NO llevan la raya verde arriba (`border-top` de `.card`).
- Orden de la pantalla (lo pidió así el usuario):
  1. **Banner hasta arriba** (`#vzMini.vz-banner`): arriba el rango de lo que se ve
     (`vzRangoTxt`: "Últimos 7 días · 24 al 30 nov", "Últimas 8 semanas · …", "Últimos 6
     meses · jun a nov 2026", según Días/Semanas/Meses), el **total vendido** de ese rango y
     "Ganancia $…" (solo si puede ver ganancias). Luego la gráfica y, **debajo** (no encima:
     el usuario pidió que no tape la gráfica), una pastillita chica: **"Toca para ver en
     grande"** (`.vz-bn-pill`). Sin Detalles ni
     Días/Semanas/Meses: eso se cambia adentro, en pantalla completa.
  2. Un renglón (`.vz-ctrls`): **botón de fechas + botón "Todo"** juntos, y **Detalles** a la
     derecha. "Todo" (`statsOriginSegHTML` → `.vz-origin-btn`) abre una hoja
     (`openStatsOrigin`) con Todo / En caja / Tienda digital, igual que la de fechas. Ya NO
     hay pestañas de Todo/Caja/Tienda a la vista.
  3. Las tarjetas y lo demás. El título "Estadísticas" queda oculto a la vista (`.vz-sr`).
  **Todo, En caja y Tienda digital usan la MISMA pantalla** (solo cambia qué ventas cuenta,
  con `withSalesOrigin`). La pantalla aparte de la Tienda digital (`mdiStatsHTML`) se borró.
  En el botón, "Tienda digital" dice solo "Tienda" para que quepa en el renglón.
  **Detalles** funciona en cualquier periodo (Hoy, Ayer…): si no hay ventas, el apartado
  muestra SOLO "Sin ventas hoy / ayer / esta semana / este mes / este año / en estas fechas"
  (según el filtro). Sin el "Todavía no hay ventas" de ¿Cómo vas? (el usuario lo quitó).
  **Detalles** abre **su propio apartado a pantalla completa** (`openStatsDetail` /
  `closeStatsDetail`, `#vzDet`), con "<" para regresar (o deslizar hacia abajo / Esc). Su
  contenido se copia de `#statsDetail`, que la vista deja siempre escondido. Ya no se
  despliega abajo en la misma pantalla (`toggleStatsDetail` / `statsDetailOpen` ya no existen
  en index.html; el gancho viejo de vendo-premium.js está apagado y no estorba).
  El usuario está pensando si después hace Estadísticas a pantalla completa: pregúntale.
- **Gráfica en pantalla completa** (`#vzFs`, `vzFsOpen` / `vzFsClose`): se abre
  **deslizando hacia arriba** o **tocando** la gráfica del banner. Arriba "<" para regresar (también se cierra deslizando hacia abajo o con Esc).
  Flechas ‹ › cambian entre **Barras, Línea (tipo trading, `vzLineHTML`) y Pastel**, y las
  tres ocupan **el mismo cuadro** (`.vz-fs-chart`, alto fijo `--vzh`). Abajo ya NO va la lista
  de Hoy/domingo/sábado… (el usuario la quitó).
  **El tipo elegido se guarda** (`vzFsType`, `localStorage vp_vz_tipo`) y **el banner se
  dibuja con ese mismo tipo** (barras, `vzLineMiniHTML` o la dona sola con `mini`). El banner
  mide siempre lo mismo (164 px) sin importar el tipo.
- La gráfica de horas de la Tienda digital (`md-charts`) NO se cambió.
- Estadísticas: **Imprimir va abajo a la derecha** (`.inv-actions.rep-solo`, `justify-content:flex-end`)
  y ya NO sale el aviso "Sin ventas en este periodo · Toca el filtro…" en la pantalla (el
  usuario lo quitó; dentro de Detalles sí queda un aviso propio).
- Estadísticas **se ven completas aunque no haya ninguna venta** (gráfica, botones y tarjetas
  en $0): el usuario pidió que se vean desde la primera vez. Ya no existe el aviso "Aún no hay
  ventas registradas". Sin datos, los ejes van de $0 a $100 (`vzNiceTop`).

## Nueva venta en PC: IGUAL a la captura del usuario (30 nov 2026)
El usuario mandó una captura de un POS de tablet y pidió **"igualito: distancia, tamaño,
grosor, todos los productos", solo cambiando el naranja por el verde**. Antes había pedido
otras cosas (sin esquinas redondas, categorías en una fila deslizable, productos en
rectángulo): **todo eso quedó descartado** por esta última petición. Solo PC
(`min-width:1100px`); celular y tablet no cambian.
- **Menú lateral en TODAS las pantallas de PC**: blanco, letra delgada gris (500); la
  sección elegida va en **verde clarito (`--vp-soft`) con letra verde (`--vp-green-d`)**;
  "Nueva venta" es una opción más (no un botón verde aparte). Mismo ancho (248px) y mismas
  posiciones en todas.
  **PROHIBIDO el relleno verde fuerte con letra blanca en los botones del menú** (el de la
  captura con naranja → verde). El usuario lo rechazó dos veces y pidió borrarlo "para que
  no lo vuelvas a poner". No lo uses en el menú en ninguna pantalla.
- **TODO CUADRA ENTRE PANTALLAS** (lo pidió el usuario): en PC todas las pantallas llevan
  el diseño de Nueva venta: **fondo blanco** (también el encabezado), el encabezado con
  "VendoPlus" y el usuario **en la misma fila** en todas, y los buscadores **gris clarito
  sin borde** (`#F4F5F7`). **Sin la barra de scroll de la página** a la derecha (ni al
  deslizar): el usuario la pidió quitar; se desliza igual con ruedita/touchpad/teclado. El panel de la derecha de Nueva venta tiene su título en la misma fila que el usuario y la rayita del encabezado a la
  altura de la de arriba (`padding-top:32px` en `.sale-panel .sp-card, .inv-panel .sp-card`;
  el encabezado mide igual con o sin botoncitos). Si cambias márgenes, revisa que cuadre.
- **Buscador de Nueva venta** gris clarito a todo lo ancho, sin borde; los botones de
  escanear y venta libre (y la mesita) van al lado, del mismo gris.
- **"Productos"** (`salePcHeadHTML`): **los productos van SIEMPRE en lista** (2 dic 2026: el usuario
  quitó "Ver en cuadros" y con eso los dos botones; `saleVista`/`saleSetVista` ya no existen). La
  clase `body.sale-lista` se pone siempre porque de ella cuelga el diseño de la lista: la foto a la
  izquierda ocupando todo el alto.
- **Categorías**: tarjetas **BLANCAS** con borde gris fino (3 dic 2026: el usuario pidió quitarles
  los colores; "Sin categoría" ya no tiene gris aparte). **Chicas** (50px de alto),
  **4 por fila**, con el nombre y "N productos" **en la misma fila** (lo pidió así después);
  debajo una rayita y luego los productos.
- **Productos**: TODOS, por categoría, con el nombre de la categoría como título grande
  (como "Favoritos de los clientes"). Tarjeta con la **foto arriba** (2.2:1), **SIN nada en la
  esquina** (el usuario quitó el "+" y luego el numerito verde de la cantidad, 2 dic 2026;
  `.pc-plus` ya no existe). No los regreses,
  nombre, y abajo el precio y la pastillita de existencias (`.pc-foot`; amarilla si quedan
  pocas, roja si se acabó). En PC no se ven la barra de − / + ni el aviso "Quedan N".
- **Panel derecho** (`vp-sale-panel`, `spPiezas()`): "Nueva venta" con dos botoncitos
  redondos (ventas en espera y vaciar); cada producto **con su foto a la
  izquierda** (lo pidió después), el nombre, la cajita
  [− 1 +] (el − se vuelve bote de basura cuando queda 1) y su importe; luego el total;
  hasta abajo **"Más opciones | Guardar orden"** y el botón verde **"Cobrar $… »"**.
  "Más opciones" (`spMasOpciones`) abre: descuento, venta libre, ventas en espera y vaciar.
  **Ventas en espera en PC: SOLO el botoncito de pausa** de arriba del panel, con un
  numerito rojo (`.sp-badge`) si hay alguna. El usuario pidió quitar en PC la barra
  "Ventas en espera" de arriba de los productos (`.parked-bar`, en celular se queda) y el
  botón "Ver ventas en espera (N)" del panel vacío (`vacioHTML`). No los regreses.
  **Panel vacío** (`vacioHTML`): el usuario pidió algo "más profesional" que el carrito
  dibujado. Ahora es un icono chico de ticket en un círculo gris, "Sin productos todavía",
  una línea de ayuda, y abajo el **Total $0.00 y Cobrar apagado** (misma forma que con
  productos). Sin animación de rebote (solo aparece suave).
  "Guardar orden" = En espera (con mesa o comandas conserva su propio texto).
- **Entrar y salir de Nueva venta sin brincos** (lo pidió el usuario): el panel se pinta
  con `morphHTML` (solo cambia lo que cambió, las fotos no parpadean) y al ENTRAR aparece
  ya listo, sin animaciones (`spFx(true)`); las animaciones solo son para lo que se agrega
  estando ahí. **Al agregar un producto en PC NO "vuela" al carrito** (el usuario lo quitó:
  quería algo "profesional, no tan juguetón"): `fly()` de `vp-fly` se sale si hay
  `sale-panel-on`. En su lugar `spFx` (con `el.animate`, para que no se corte al
  redibujar) hace que el renglón nuevo aparezca suave (260 ms, baja 6 px) y se ilumine en
  verde clarito que se apaga solo (1.4 s); si solo subió la cantidad, solo se ilumina
  (0.9 s). Sin rebotes en el total ni en los botones. En celular el vuelo sigue igual.
  **Muchos productos:** el total y los botones se quedan fijos abajo y la lista se recorre
  sola (sin barra de scroll) hasta el producto que se acaba de agregar o cambiar (`spFx`).
  **OJO al borrar:** `collapse()` (animación de salida del renglón, con `fill:forwards`)
  cancela su animación al terminar. Como el panel reusa los renglones con `morphHTML`, si
  la animación se quedaba, el producto de abajo heredaba el renglón invisible y
  "desaparecía". No quites ese `a.cancel()`.
  En PC las primeras 16 fotos del catálogo se piden y decodifican junto con la
  pantalla (`loading="eager" decoding="sync"`); las demás, y TODAS en celular, siguen en `lazy`.
- **El usuario pidió: "no me toques nada del celular, ahorita solo es de PC".** Todo lo
  de este diseño va dentro de `@media (min-width:1100px)` o detrás de `matchMedia` de PC.
  No cambies nada que se vea o se comporte distinto en celular sin que lo pida.

## PC: TODAS las pantallas a todo lo ancho (2 dic 2026)
El usuario vio que Inventarios llenaba la pantalla y las demás no (topadas en 1500 px y centradas).
Ahora en PC `#view.view` y la `.topbar` van con `max-width:none` en todas las secciones (bloque PC
junto a `.bottomnav{ background:var(--c-white)…}`). No regreses el ancho máximo.
- El logo de Stripe del menú lateral va en su **morado** (`#533AFD`), no en gris: el usuario lo pidió.

## Inventarios en PC: tabla a todo lo ancho, SIN panel de detalle (1 dic 2026)
Solo PC (`min-width:1100px`); en celular nada cambia (las columnas `.pr-col` / `.inv-thead`
van ocultas).
- Cada renglón (`renderProdRow`) muestra en columnas: **foto, nombre, categoría, stock,
  stock mínimo, costo y precio**, y al final el switch de activo y las acciones (existencias,
  editar, eliminar). Arriba, los títulos de las columnas (`.inv-thead`). La columna de costo
  dice "—" si el usuario no puede ver ganancias. Stock en amarillo si quedan pocos, en rojo
  si se acabó.
- **El panel derecho "Detalle del producto" se QUITÓ** (lo pidió el usuario): se borraron
  `invPanelHTML`, `invSelect`, `invSel`, el script `vp-inv-panel` y los estilos `.inv-panel` /
  `.ip-*`. Tocar un renglón ya no hace nada. No lo vuelvas a poner.
- **La tabla ocupa toda la pantalla**: en Inventarios la vista y el encabezado van sin ancho
  máximo (`max-width:none`) y las columnas crecen proporcionalmente (`minmax(...fr)`). La
  columna Categoría se ve siempre (ya no se esconde en PC angosta).
- **Pocos verdes** (lo pidió el usuario): en PC los renglones van **sin la rayita de color**
  a la izquierda. Los switches siguen verdes.
- **Inventarios ya no tiene el aviso amarillo/naranja "Te queda poco de N productos"**, ni
  en PC ni en celular (el usuario lo quitó en los dos). Se quitó la llamada a
  `stockWarningCardHTML()` en `renderProducts`; la función se queda porque la usa la vieja
  pantalla de Inicio. No lo vuelvas a poner en Inventarios.

## Agregar / editar producto en PC: pantalla completa en dos columnas (1 dic 2026)
**A todo lo ancho de la pantalla** (sin ancho máximo; la izquierda mide ~32%).
Solo PC (`min-width:1100px`, `pfPcLayout()` en el script del formulario, junto a
`vpEnhanceProductForm`); en celular el formulario queda igual. Reacomoda el MISMO
formulario (mismos ids y el mismo guardado), no es otro:
- **Izquierda** (`.pfpc-left`): una tarjeta con la **foto** grande (se toca para subirla) y
  debajo la **vista previa en vivo**: categoría, nombre, precio y descripción
  (`.pfpc-prev`, se actualiza al escribir). Abajo: "Así se verá en tu catálogo…".
- **Derecha** (`.pfpc-right`): nombre, **precio de venta y de producción lado a lado**
  (`.pfpc-two`), categoría y el botón **"Opciones avanzadas"** que **se despliega ahí
  mismo** (no cambia de pantalla como en celular): descripción, mayoreo, código,
  existencias y tamaños. Si al guardar hay un error allá adentro, se abre solo.
- **Abajo, fijo** (`.pfpc-foot`): Cancelar y "Agregar producto" (verde) o "Guardar cambios"
  (blanco, `.is-edit`). Encabezado: "←" y el título juntos a la izquierda.

## PC: todas las hojas y ventanitas más cuadradas, sin brillo en las casillas (1 dic 2026)
Solo PC (bloque "PC: todas las hojas y ventanitas más cuadradas"). Empezó con "Poner en
espera" y el usuario pidió el mismo estilo en todas: toda `.modal-sheet` (y `askConfirm`)
va con esquinas de 12px; icono, casillas, botones, "Debe haber", nota y ticket con 8–10px
(medio cuadrados, no pastilla) y los botones sin sombra. Al escribir en una casilla NO sale
el brillo verde alrededor (`box-shadow:none` en los `:focus`), solo el borde verde. Agregar /
editar producto en PC sigue a pantalla completa sin esquinas. En celular nada cambió. Lo de ADENTRO de las hojas
también (lo pidió con "Más opciones"): listas `.acc-list`, tarjetas, avisos, buscador,
opciones y fotos con 10px; los cuadritos de icono (`.acc-ico`…) con 8px; listas y tarjetas
sin sombra.

## Caja y corte en PC: una sola tarjeta (1 dic 2026)
Solo PC. `renderCash` envuelve la tarjeta y los botones en `.cash-wrap` (en celular no tiene
estilo: se ve igual que antes). En PC es **una tarjeta blanca de borde fino**: a la izquierda
el icono gris, "Caja abierta", el monto (30/700) y "Desde …"; a la derecha, en fila, el
**historial** (cuadrito gris), **Corte** (blanco) y **Cerrar caja** (verde), a tamaño normal
(44px, esquinas 8px, sin sombra), ya no las dos barras gigantes a todo lo ancho. Caja cerrada
igual, con "Abrir caja" a la derecha. **El usuario reiteró: de aquí en adelante SOLO PC, en
celular ya no se toca nada.**

## Hoja de "Corte" en PC: dos columnas + el reloj solo abre el historial (1 dic 2026)
Solo PC (en celular `.ccs`, `.ccs-left`, `.ccs-right` no tienen estilo y `.ccs-due` va oculto:
se ve igual que antes). `openCashCutSheet`:
- **Izquierda quieta** (`.ccs-left`, 300px): "Debe haber en efectivo" (`.ccs-due`), **Hacer
  corte parcial** y Entrada / Salida / Gasto uno debajo del otro.
- **Derecha con su propio scroll** (`.ccs-right`): Vendido / Efectivo / Tarjeta, Movimientos
  de caja y Cortes anteriores. La hoja mide fijo (`min(720px, 86vh)`, 960px de ancho) y solo
  se desliza la derecha. "Listo" se esconde en PC (está la X).
- **El botón del reloj** (`.cash-hero-hist` → `cashHistBtn()`): abre **solo el historial**
  (`openCashHistory`, "Historial de cortes" con `cutsTabHTML()`), **en PC y en celular** (el
  usuario lo pidió también en Android).

## Portada "Activa tu Tienda digital" en PC (1 dic 2026)
Solo PC (bloque junto a `.md-intro .md-intro-go`). A **todo lo ancho en cualquier pantalla**
(sin el `max-width` de `.sth`, `#view` ni la `.topbar` mientras se ve la portada, con `:has(.md-intro)`):
foto a la izquierda **siempre llena** (`object-fit:cover`, sin franjas grises), texto a la
derecha con aire (`clamp`), y el botón **"Activar Tienda digital" de tamaño normal** (46px,
ancho automático, esquinas 8px, sin sombra). **El usuario NO quiere el botón verde enorme.**
La portada **"Conecta tu cuenta de Stripe"** (también `.sth-connect`) lleva el MISMO acomodo en PC, con su botón morado de tamaño normal (lo pidió después).

## Stripe en PC (ya enlazado): portada sin imagen grande (1 dic 2026)
Solo PC. **Dos opciones del mismo tamaño lado a lado** (`.sth` en grid de 2 columnas): "Pago en
tu Tienda digital" con **miniatura chica** (132px) de su imagen, título, pastilla y texto, y
"Stripe · Saldo, pagos…" con su logo (el renglón chico, como lo quiere el usuario). La imagen
grande **solo va adentro** del apartado: se probó una tarjeta horizontal grande en la portada y
el usuario dijo que se confundía con lo de adentro. Bordes finos, esquinas 12px, sin sombra.
- **"Pago en tu Tienda digital" (`stHubMenuHTML`) en PC, SIN scroll:** imagen más chica a la
  izquierda (`.sth-sub-grid`, alto máx. el de la pantalla menos el encabezado); a la derecha
  **"Cómo funciona" con los 4 pasos** (`stPasosLadoHTML`, de `ST_PASOS`) y por eso en PC se
  oculta el botón "Ver pasos para usarlo" (en celular ese botón SE QUEDA). Lo demás de esta
  pantalla sigue igual en celular.
- **Sin contorno verde y sin "Activado", también en CELULAR (1 dic 2026).** El usuario lo pidió
  explícitamente para Android, así que estas dos reglas ya NO viven en el bloque de PC:
  · `.sth-sub:not(:has(.sth-sub-grid)) .sth-art.on{ box-shadow:… }` — el contorno verde de la
    imagen se quedó **solo en Cobro con NFC**, que es el otro `.sth-sub` (no tiene `.sth-sub-grid`).
  · `.sth-sub:has(.sth-sub-grid) .sth-estado{ display:none }` — la franja Activado / Desactivado
    ya no sale ahí en ningún tamaño; el apagador del título ya lo dice.
  `stEstadoHTML` sigue existiendo porque la usa la pantalla de NFC. No regreses ninguna de las dos.
- **Comandas en PC, más abajo:** en la pantalla de las áreas la página va sin su espacio vacío
  de abajo (`#view` con `padding-bottom:18px`), así las fotos y "Tu equipo" llegan casi al borde
  de la pantalla sin scroll (el usuario pidió "bajarlo un poco más").
- **Estadísticas detalladas (`#vzDet`) en PC:** a todo lo ancho, sin la barra del scroll, y los
  apartados en **columnas** (`.vz-det-body{ columns:600px 3 }`: 2 en laptop, 3 en pantalla muy
  grande), indicadores de 2 en 2, y en PC las dos donas de `.vz-pair` se separan en dos
  apartados (juntas se salían de la columna y se encimaban: el usuario dijo "se ve todo acumulado").
  `openStatsDetail` mete cada título con lo que va debajo en un `.vz-det-sec` (`break-inside:
  avoid`, no se parte entre columnas). En celular esas cajas no tienen estilo: se ve igual.
  Sin ventas (solo el aviso "Sin ventas hoy…"): `.vz-det-body:has(> .vz-det-sec:only-child)` va
  sin columnas y el aviso **centrado en la pantalla** (antes se iba pegado a la izquierda).

## Cobrar pedido en PC: dos columnas, una sola pantalla (1 dic 2026)
Solo PC. `.pay2` se reparte en tres cajas que en celular son `display:contents` (no cambian
nada, mismo orden de siempre): `.p2-l1` (izquierda arriba: **Total a cobrar** grande en una
tarjeta gris clarito, y el aviso del pedido de la Tienda digital), `.p2-r` (derecha: efectivo
recibido, método de pago, lo de tarjeta/fiado/mixto, tipo de servicio y propina) y `.p2-l2`
(izquierda abajo: totales, mesa y **Cobrar** con **Volver** debajo). La hoja mide 1000px.
La animación de `vp-pay-fx` ahora busca `[data-fx]` dentro de esas cajas (antes `:scope >`).
- **El cuadro "Total a cobrar" llena todo el alto libre de la izquierda** con el número en medio
  (3 dic 2026: filas `1fr auto`, `.p2-due` con `flex:1`).
- "Si lo dejas vacío, se cobra el monto exacto" / "Cambio: …" (`#cashHint`, `.pay2 .field-hint.ok`)
  va en **negro**, no en verde, en PC, tablet y celular (lo pidió el usuario).
- **Fotos de las áreas (PC) mejoradas (1 dic 2026):** `img/comandas-{caja,mesero,cocina}-pc.webp`
  eran 480×810 muy comprimidas y al verse grandes salían "pixeleadas, con cositas blancas". Se
  procesaron (quitar ruido de compresión mezclado con la original, al doble 960×1620, nitidez
  suave, blancos neutros al 12% y saturación +5%), sin hacerlas "más reales" (el usuario solo
  quería buenos colores). Versión `?v=3` en `vendo-comandas.js`, `VP_IMGS` (index.html) y `sw.js`.
  Las `-cel` no se tocaron. No hay originales más grandes en el repositorio.

## Productos de Nueva venta en PC: tarjeta bajita y foto CUADRADA (1 dic 2026)
Solo PC (`min-width:1100px`); en celular y tablet nada cambia.
- La tarjeta pasó de `aspect-ratio:4/3` a **`2 / 1`** (la mitad de alta que ancha): de ~235 px
  de alto bajó a ~153. Lleva `box-sizing:content-box` **a propósito**: sin eso el borde de
  1 px hace que la foto de la vista de lista quede 151×150 en vez de cuadrada. No lo quites.
- **Vista de lista:** la foto va a la izquierda ocupando el **50 %** del ancho y todo el alto,
  así queda un **cuadrado exacto** (se midió: 151×151 en 1920, 188×188 en 1440). Antes era 42 %
  y salía un rectángulo parado.
- **Vista de cuadros:** la foto sigue arriba, ahora como una franja (≈3.4:1, antes 3:1), y las
  filas son `minmax(0,1fr) auto auto` (la foto se queda con lo que sobra) en vez de `44%`.
  El usuario eligió que las dos vistas sigan midiendo lo mismo, sabiendo que en cuadros la
  foto se vuelve más delgada.
- **La rejilla se acomoda sola**: `repeat(auto-fill, minmax(300px,1fr))` en vez de `repeat(4,…)`.
  Quedan 4 por fila en pantalla grande (1920), 3 en 1600 y 2 en laptop de 1440, para que la foto
  cuadrada y el texto nunca se aprieten. **Lo eligió el usuario**: no lo regreses a 4 fijas.

## Stripe (finanzas) en PC: a todo lo ancho y con el Resumen (1 dic 2026)
Solo PC (`min-width:1100px`, bloque "Stripe en PC: la pantalla completa, sin huecos", después
del de 900px). En celular y tablet NADA cambia.
- **A todo lo ancho** (`max-width:none`; antes estaba topada en 1120 px y dejaba franjas blancas
  a los lados), con la izquierda de 320–360 px. **El encabezado también** (`.stf-top-in` con
  `max-width:none`): se quedó topado en 1120 px y el usuario vio el "<" y "Stripe" centrados,
  sin cuadrar con las tarjetas de abajo. Si cambias el ancho de uno, cambia el del otro.
- **La tarjeta de la derecha llega hasta abajo sola**: `.stf` va `flex:1 1 auto; min-height:0;
  align-items:stretch` y `.stf-col-b` con `height:auto` (ya NO `calc(100dvh - 160px)`, que
  dejaba un hueco de ~140 px cuando el encabezado medía distinto). No regreses la cuenta fija.
- **Resumen** nuevo debajo de los botones (`stFinResumenHTML`, clases `.stf-rz*`): cuatro
  cuadritos con **Cobrado con tarjeta** (y cuántos pagos), **Comisiones de Stripe**, **Devuelto
  a clientes** y **Retirado a tu banco** (con la fecha del último). Se saca de lo que ya trae
  `finanzas` (`charges`, `movements`, `payouts`): **no le pide nada nuevo a Stripe**. Por eso el
  pie dice "De tus movimientos más recientes": la función solo trae los últimos 25 pagos y 30
  movimientos, así que no lo presentes como el total histórico.
  `.stf-rz{ display:none }` fuera de PC: en celular no se ve.
- **Los renglones de Pagos / Historial se acomodan en columnas**
  (`repeat(auto-fill, minmax(380px,1fr))`): 3 a lo ancho en 1920 y 2 en 1440, para que no se
  estiren de lado a lado. `.stf-vacio` va `grid-column:1 / -1`.

## PRUEBA: SIN CONTORNOS Y LETRA GRIS → NEGRA (21 dic 2026, lo pidió el usuario: "lo veo y si está bien lo dejas así")
- TODO está en DOS bloques al final del body, justo antes de `vp-arranque-fin`: `<script id="vp-sin-contornos">` recorre las
  hojas de estilo antes de dibujar: borde gris en los 4 lados (o `var(--border/--line/--vp-line/--c-silver…)`) → `border-color:
  transparent`; letra gris (`var(--ink-soft/--ink-faint…)`, #6B7280, #9CA3AF…) → `#111827`. Se quedan los bordes de color
  (verde/azul/rojo), los divisores de un solo lado, placeholders y deshabilitados; se salta Tienda digital del cliente,
  gráficas, robot y Leaflet. `<style id="vp-sin-contornos-css">`: casillas de formularios con fondo gris `#F3F4F6`;
  buscadores, escanear / venta libre (`.tool-btn`), `.btn.white/.ghost`, el usuario de arriba y los iconos de Secciones (`.vp-app-ico`) SIN fondo (transparentes, lo pidió el usuario). PC y celular.
- **Si el usuario NO lo quiere: borrar esos dos bloques y ya.** Si lo aprueba, conviene pasarlo a las reglas originales.

## COMANDAS BORRADO POR COMPLETO (18 dic 2026, lo pidió el usuario: "Borrar Comandas")
- Se borraron `vendo-comandas.js`, `vendo-comandas.css`, el botón de la sección, todas las llamadas `window.VPComandas…`
  (venta, carrito, cobro, mesas, en espera, Premium) y las fotos `img/comandas-*`, `img/promo-comandas-*`, `img/vacio-caja.webp`
  (también de `VP_IMGS`, `VP_PROMOS_IMG` y `sw.js`). Premium ya no anuncia Comandas (lista de planes y anuncio 4).
- **Se quedó dentro de index.html** lo que otras pantallas usaban de ahí:
  · `<script id="vp-portadas">` → `window.VPPortada = { html(clave), abrir(clave) }`: portadas de Premium de la Tienda digital
    y Stripe (antes `VPComandas.portadaHTML/portada`), con `fitCm`/`fitPromo` (el piso ya cuenta `#vpCelNav`).
  · `<style id="vp-usuarios-css">`: el CSS de los formularios de Usuarios (`.cmf*`, `.usd-form`, `.cm-back`) y de las portadas
    (`.cm-promo*`, `.cm-fit*`). Las clases conservan su nombre `cm-`/`cmf-`. Se comprobó pixel por pixel: se ven igual.
- Se borraron 73 reglas de CSS de clases de Comandas que ya nadie pone. Las tablas `vp_comandas_*` de Supabase NO se tocaron.

# Notas para Claude (VendoPlus)
