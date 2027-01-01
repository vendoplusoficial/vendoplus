## REGLA FIJA: NADA DE FONDOS GRISES (26 dic 2026, lo pidió el usuario y NO quiere repetirlo; celular; manda sobre todo lo de abajo)
- **Todas las secciones, subsecciones, hojas y cuadros que se abren van sobre BLANCO PURO `#FFFFFF`** (también detrás de la hora y abajo). Nada de `#FCFCFC`, `#F3F3F3`, gris clarito ni gris café de fondo. Las tarjetas se distinguen con su filito, no con fondo gris.
- **Los BOTONES tampoco van grises** (Eliminar / Cancelar, flechitas, filtros…): blancos con filito finito (`inset 0 0 0 1px rgba(20,16,40,.1)`).
- **Las pantallas que suben (Precio, Descripción, Categoría, Nueva categoría) no oscurecen lo de atrás.** Solo los avisos y cuadros chicos (Estado del producto, Sucursales, Cerrar sesión) llevan lo de atrás oscurecido.
- **`.app` NO lleva zoom en celular** (27 dic): el tamaño (`--z` .9) va en el encabezado, `#view` y la barra; las secciones con medidas propias llevan `--z:1`. Con zoom en `.app` el iPhone enseñaba todo grande y luego chico. No lo regreses.
- **Al escribir NO se marca el contorno de ninguna casilla, de NINGÚN color** (ni azul ni gris; lo pidió dos veces, manda sobre todo lo de abajo): se queda igual que sin tocar, solo sale la rayita negra.
- **SIN TEMBLOR AL ENTRAR a una sección o a un producto** (iPhone): `#view` sin capa y el encabezado con la suya SIEMPRE (`will-change:transform`); no cambies capas, `position` ni la clase `du-lento` con la pantalla a la vista (`duLentoPon` la guarda para el próximo cambio de sección). La X y Guardar pasan a `fixed` solo al deslizar.
- **Dejar presionado** un producto o una categoría (pastillas, títulos y las pantallas Categoría / Categorías) = SELECCIONAR como en Shopify (`duSel`, captura del usuario): palomita azul, tocar otros los suma, y barra BLANCA (`.du-slb`; se hizo negra como la captura y no la quiso) con cuántos van, Eliminar y "…" (Seleccionar todos). Siempre pregunta antes (`duBorraProd(...ids)`, `duBorraCat(ids)`).
- **Crear pedido** (vista `sale` en celular, `duPedidoHTML`, capturas de Shopify): Detalles de contacto, Productos y Pago, y abajo Cobrar. **Cobrar en celular** (`duCobrar`, para Crear pedido, Venta rápida y pedidos de la tienda) = SOLO el total y el botón MORADO que se deja presionado: sin método de pago, tipo de servicio ni cambio (se guarda en efectivo o con lo del pedido). Luego `duCobrado`: palomita en círculo morado, confeti (una vez) y el total; arriba a la derecha una pastilla con Imprimir y Compartir. Se hizo una impresora 3D que sacaba el ticket y la quitó: no la regreses. Las notas se escriben en `duHojaNota`. Hojas: `duPedElige` (buscador + CATEGORÍAS, sin filtros, barra blanca con "Ver seleccionados"), `duPedLibre` (artículo personalizado: sin peso ni producto físico y SIN abrir solo el teclado), `duPedDescuento`, `duPedEnvioHoja` (renglón del carrito con `envio:true`), `duPedClientes` (Seleccionar cliente, + arriba) y `duClienteNuevo` (Crear cliente: SOLO nombre, apellido, teléfono, dirección y nota; también en la sección Clientes). **Agregar producto NEGRO `#242424` y Cobrar MORADO** (lo último que pidió; ya no verde). Usa el mismo `cart` / `checkout`; PC sigue con `renderSale`.
- **Historial de pedidos** (`duHistorial`, `.du-hi`, celular, captura de Shopify): pantalla propia, YA NO va en Estadísticas (sin Resumen | Historial). "<" y nombre en medio como Cuenta, buscador con SOLO las 2 flechitas (ordenar, `DU_ORD`), pedidos por día (Hoy, Ayer, 24 de diciembre), todas las fechas, SIN foto (la quitó). Sin pastillas, filtros, + ni "…". Manda sobre todo lo de abajo del Historial. PC igual.
- **Títulos de TODAS las secciones como el de Cuenta** (27 dic): centrados arriba, Instrument 600 de 22.2px. Una sección nueva ya sale así sola. En Tienda digital activa, Compartir va a la izquierda para que quepa. Manda sobre "nombre grande" de abajo.
- **Descripción del producto = SOLO texto** (27 dic): se quitó la barra de formato (Párrafo, B, I, U, color…). No la regreses. Las que ya tenían formato lo conservan hasta que se editen.
- **Guardado** (Inicio, capturas de Shop): vacío = dos hojas giradas con `guardado.webp` (tres menús en abanico con hamburguesa; no repitas dibujos ya usados), "Aún no has guardado ningún diseño" y "Ver diseños"; con algo = diseños de 2 en 2 DEL TAMAÑO DE UN CELULAR (9 / 19, nunca cuadrados) con corazón morado, sección y nombre. SIN colecciones ni la palabra artículo.
- **Categorías (3 puntitos de Productos / 3 rayitas) = SUBSECCIÓN** (vista `categorias`, `duCatsHTML`): "<", título en medio, entra de lado, sin rayita gris. Ya no es hoja. La de elegir categoría DENTRO del producto y Nueva / Editar categoría siguen siendo hojas.
- **Escanear con IA = SUBSECCIÓN en celular** (vista `escaner`, `.du-ia`; lo que se ve lo arma `vistaCel` en vendo-escaner-ia.js según el paso: inicio, carga, error, revision): entra de lado, "<" y título en medio, dibujo `foto.webp` (celular con el menú de piel; lo pidió). "Ver la foto" sale POR ENCIMA (`duVeFoto`, tocarla acerca), nunca hacia abajo, y los botones morados van SIN sombra morada. Ya NO es hoja de media pantalla (manda sobre lo de abajo). PC sigue con sus hojas.
- **Productos e Historial, lo de arriba** (27 dic, captura de Shop): lo que sube se aclara parejo con un degradado blanco (`.du-pr-fijo::before`), SIN vidrio ni `mask` (en iPhone embarraba y cortaba las letras). Categoría elegida = pastilla BLANCA con sombrita, no gris. Manda sobre "van sobre vidrio" de abajo.
- **"Ver todo" de Inicio = SUBSECCIÓN blanca** (vista `seccion`, `duVer`, `.du-ver`), ya no un cuadro fijo con el color de la sección. Manda sobre lo de abajo.
- **Agregar / Editar sucursal** (capturas de Shopify): Agregar = hoja `duSucLista` con "Listo" y un + que la crea EN EL MOMENTO y entra a ella (la hoja se cierra), sin formulario ni textos de ayuda. Cuadritos todos MORADOS, etiqueta VERDE "Elegido" (la misma de Activo) en la que está, y sin dirección no se escribe nada. Al crear dice "Creando y entrando a Sucursal 2"; al cambiar, "Entrando a Sucursal 2": segundo y medio, tapando TODO (`duTapa`: en iPhone es parte de la página), y luego la app entra con animación (`duArranca`) (`duSucEntra`). Editar = en el MISMO cuadro del pin (NO en una hoja blanca): puntitos para el orden, círculo con − para eliminar y Listo negro. La dirección se pone en Información de tu tienda; mientras le falte a la ELEGIDA, Tienda digital enseña ese paso pendiente (también ya activa, `du-pas-1`) y los clientes no ven esa sucursal (`duSucFilas`). La principal (id `1`) puede ir en cualquier lugar de la lista: no uses `l[0]`.
- **Un pedido del Historial** (vista `pedido`, `duVentaHTML`, captura de Shopify): "<", pastilla Imprimir | Compartir, número + estado + fecha, el ticket EN IMAGEN y abajo SOLO Cancelar pedido (o Eliminar si ya está cancelado). Sin Devolución en celular (PC sí).
- **Todo se siente al presionarlo** (video de Shopify, lo pidió el usuario): UN solo lugar, el bloque PRESIONAR al final de vendo-duet.js (se hunde y rebota, propiedad `scale`; lo que abre pantalla espera 130 ms, `LUEGO`). No pongas `:active` con transform en botones nuevos. Productos y categorías (lo que se deja presionado) NO se achican: se aclaran y solo se hunde la foto (`cual`), sin NINGÚN `animate` en el renglón, porque el iPhone dejaba las letras dobles. Escribe `scale` cuadro por cuadro A PROPÓSITO: con `el.animate` el iPhone dejaba las letras dobles. EXCEPCIÓN: dentro de `.du-lista` (Inicio, scroll-snap) NUNCA escribas `scale` ni nada que cambie medidas mientras se desliza: Safari regresa a la sección de antes. **Menús chicos y Sucursales = GOTA** (`duGota`): el botón se estira, se vuelve el menú (queda encima del botón) y al cerrar se recoge en él.
- **Al cambiar de pantalla con la página en vuelo** (`duFrena`, en `goTo`): el vuelo seguía en la nueva y la bajaba sola. Si algo nuevo cambia de pantalla sin `goTo` o regresa arriba con código, llama `duFrena()`.
- **Productos sin nada** (27 dic, captura de Shopify; manda sobre lo de abajo): `productos.webp` (hamburguesa, pizza, lata de cola y sushi: VARIOS productos, no un combo; ni la campana de servir), "Agrega tu primer producto", su frase propia ("Sube tus platillos con foto y precio…"), todo CENTRADO entre el título y la barra, y el botón NEGRO a todo lo ancho "+ Agregar producto", que abre DIRECTO el producto nuevo. Se hizo una subsección con Escanear con IA y Agregar manualmente y la quitó: Escanear queda en las 3 rayitas (y en los 3 puntitos cuando ya hay productos).
- **Dibujos REALISTAS y de COLORES VIVOS** (los de plástico le parecieron "muy falsos" y los de color bajito "muy apagados"): `marca/comida-3d/reales.py`, como `productos` (luz de estudio, saturación arriba). SIN sombra en el piso (en Android se veía como mancha gris). La lata dice "Cola", NUNCA Coca-Cola (marca registrada). Las fotitos de la lista tampoco llevan sombra.
- **Prepara tu tienda** (27 dic): Información queda lista SOLO con nombre, teléfono Y dirección (si no, dice qué falta); el dominio se abre con la casilla VACÍA (sin sugerir el nombre) y SIN teclado (`sinFoco`); y arriba no sale el + hasta que la tienda está activa.
- **Precio** (27 dic): sin precio de comparación (ya no sale ni tachado) y con UNA sola medida en precio unitario. Se hicieron varias medidas por producto con su pantalla para elegirlas en Crear pedido y las quitó: no las regreses.
- **Casillas que no son datos de una persona** (dominio): `type="search"` y sin la palabra "nombre", si no el iPhone ofrece autorrellenar un contacto.
- **Productos, lo de arriba** (27 dic, lo último; manda sobre el degradado): blanco LISO, los productos desaparecen justo debajo de las categorías, como en Seleccionar productos. El buscador lleva las 2 flechitas (`duProdOrden`, `DU_PORD`: orden del menú, recientes, nombre, precio). Historial sigue con su degradado.
- **3 rayitas, SOLO lo que no está en otro lado** (27 dic, lo último; manda sobre lo de abajo): la barra de abajo con Sucursales se queda a la vista (sin X). Salen Clientes, Descuentos, Finanzas, Informes, Información de negocio, Usuarios, Facturación y Dominios, sin flechitas que desplieguen. Inicio, Pedidos, Productos, Historial (Cuenta), Categorías y Agregar se quitaron. Crear pedido sale solo con la tienda sin activar y Escanear con IA solo sin productos, porque ahí no tienen otra entrada.
- **Clientes sin nadie** (27 dic): ya no como la de Shopify ("es mucha copia"): centrado, con el dibujo de las tres personas (`clientes.webp`; se probó una bolsa morada, `reales.py clientes`, y pidió regresar el de antes), frase propia y "+ Crear cliente". No le copies los textos.
- **Paréntesis en el nombre de un producto** (`vpNom`): salen más chicos en celular, también al cliente. Al pintar un nombre de producto nuevo usa `vpNom` en lugar de `escapeHtml`.
- **3 rayitas, lo último** (27 dic): tocar Pedidos, Productos o Clientes ENTRA a su sección y la flechita despliega (Pedidos: Crear pedido, Historial; Productos: Agregar, Categorías, Escanear; Clientes: Agregar cliente). Se probó que solo desplegaran, con Tienda en línea / Inventario / Clientes adentro, y pidió quitarlo. Negocio solo despliega (Información). TODO lo que se abre desde ahí y no está en la barra (Descuentos, Finanzas, Informes incluidos, `DU_DE_MAS`, `DU_MSUBS`) lleva "<" y regresa a las 3 rayitas; Agregar producto se abre encima (`<`, y al guardar va a Productos). NO se marca la sección donde estás (se hizo como en Shopify y pidió quitarlo: no lo regreses). La X sale desde ABAJO (en iPhone chiquita y creciendo, sin tocar la orilla).
- **SIN DIBUJOS en Productos vacío, Tienda digital (los 4 pasos y sin pedidos) y Escanear con IA** (27 dic, lo último; manda sobre todo lo de abajo y arriba que los mencione): se borraron `productos`, `primero`, `letrero`, `disenar`, `dominio`, `recibir` y `foto`. No los regreses. Guardado, Clientes y el Historial de Cuenta sí conservan el suyo.
- **Escanear con IA**: tarjetas con renglones (Tomar foto / Elegir de la galería, "Para que salga bien") como Información de tu tienda; en Productos detectados las casillas llevan su nombre adentro.
- **El ENCABEZADO es siempre el mismo y va `fixed` en TODAS las secciones** (28 dic): en Inicio y en las 3 rayitas solo se esconde (`visibility`), nunca `display:none` ni `sticky`. Cuando cambiaba de tipo, Safari lo volvía a crear y al entrar salía detrás de la hora y luego bajaba. El hueco lo deja `#view` (padding-top con `--topbar-h`). No lo animes con transform.
- **Productos** (28 dic, lo último): lista dividida por categoría con su TÍTULO (Instrument 500 de 19.6px, no 700: "se ven muy IA"), SIN pastillas arriba; nombre en 500. Buscador con flechitas y ya. En "Seleccionar productos" (Crear pedido) sí siguen las pastillas.
- **Mover productos** (28 dic): al dejar presionado salen las 2 rayitas (en lugar del puntito) y se arrastra SOLO entre los de su categoría, de las rayitas o SIN levantar el dedo desde cualquier parte del renglón (`duLeva`; también en Categorías) (`duProdMueve` → `duCtArrastra` con `solo`); no salen buscando, con otro orden o si va solo. Toda asa de arrastrar lleva `ontouchstart="event.preventDefault()"`: sin eso en Android se deslizaba la página. En Categorías las rayitas se ven también al seleccionar.
- **Renglones que se arrastran: nada de `:active{ transform … !important }` ni `transition`** (28 dic): en el celular el renglón está en `:active` mientras el dedo lo toca y se quedaba quieto. Playwright NO pone `:active` con el dedo: pruébalo con `CSS.forcePseudoState`.
- **Estadísticas en celular** (28 dic, capturas de Shopify; manda sobre todo lo de abajo de Estadísticas): `duEsHTML`, `.du-es`. UN solo botón de fecha BLANCO ("Hoy"), tarjetas y TODAS las gráficas en CURVA (`duEsCurva`), nada de barras ni donas. Tocar la fecha = hoja `duEsFechas` con los rangos (`DU_FE`), Fechas fijas (calendario con horas) y Período móvil = SOLO elegir un día (sin "30 días" ni "Incluir período actual"). Sin Todo / Tienda, Detalles ni Imprimir. SIN porcentajes de cambio (↑ 12%): los quitó. SIN Promedio por pedido, Clientes que regresan, Cómo te pagaron ni Cómo lo pidieron (los quitó). Lo más vendido lleva la FOTO del producto a la izquierda. En el calendario, volver a tocar una fecha la quita. PC sigue igual.
- **Ventas entre celulares** (28 dic): `mesa_sales` se JUNTA por id al subir y al bajar (`ventasJunta`, `ventasAntesDeSubir`, `ventasBaja`), porque el último en subir borraba la venta del otro. Lo eliminado va en `mesa_sales_gone`. No lo quites ni subas `mesa_sales` sin juntar.
- **Cargos** (27 dic, lo último): SOLO Administrador (todos los permisos) y Personal (toma pedidos, cobra, ve sus ventas, y de inicio descuentos y cancelar: `duPermsDe`) = `role` admin / empleado (`DU_CARGOS`). Se hicieron ocho y los quitó. Permisos (`duPermisosElige`): tarjetas por tema con icono y palomita morada, NO la lista de interruptores con explicaciones (le pareció anticuada) y SOLO los 5 que sirven en celular (sin fiado, devoluciones, cambiar precio ni gastos). El menú de Cargo sale DESDE su casilla (`duMenu`), no desde abajo. Borrar una venta cancelada: SOLO el dueño. En Agregar usuario y en su página van en UNA fila: Cargo y a la derecha un botón SOLO con el icono (`duCargoFila`), que abre la hoja Permisos; empieza en Personal. Al agregar se queda en la lista. En Clientes el + de arriba sale solo cuando ya hay clientes (vacío lleva su botón).
- **CONTRASEÑA en lugar de NIP en celular** (27 dic, lo último; manda sobre todo lo que diga NIP): mínimo 8, se repite, con ojito. Se guarda en `u.pin` como huella (`pb1$…`, `vpClaveHace` / `vpClaveVa`), NUNCA el texto; no compares `u.pin` directo. Los NIP viejos y los de PC siguen sirviendo. Sin contraseña del dueño: etiqueta morada "Poner contraseña" en lugar de Elegido y SIN +. Agregar usuario entra sin teclado y la lista no lleva ningún texto.
- **Usuarios** (27 dic, lo último): + arriba a la derecha, etiqueta verde "Elegido" en el que está adentro, y a la derecha "|" y el lápiz (edita). Tocar a alguien CAMBIA de usuario ahí mismo (`duUsCambia`) con la pantalla de las sucursales (`duCubre`, "Cambiando de Alex a Ana", segundo y medio). El Dueño pasa directo; los demás ven la lista sin + ni lápiz y escriben la contraseña: NO quites esa pregunta, un empleado entraría como Dueño.
- **Clientes** (capturas de Shopify; vistas `customers` y `cliente`): lista como el Historial (buscador con 2 flechitas, $ y pedidos), vacío con `clientes.webp`, y la página de cada uno SOLO con contacto (un renglón "Ver información de contacto", sin enseñar el teléfono ahí) y nota, sin lapicitos. SIN "Con deuda", saldos ni abonos en celular (PC igual). "Agregar cliente" abre su hoja ENCIMA de las 3 rayitas y todo regresa ahí. `openCustomer` y `openCustomerForm` en celular van a lo nuevo.
- **Usuarios, Facturación y Dominios** (3 rayitas, 27 dic, capturas de Shopify; `DU_MSUBS`): regresaron los usuarios al celular (manda sobre "Sin usuarios en celular" de abajo): lista `usuarios` y página `usuario` (foto, nombre, NIP, cargo, permisos; se guarda sola), agregar en una hoja (`duUsNuevo`, pide el NIP del dueño si no tiene) y es de Premium. Facturación = su plan (todavía SIN botón de cancelar: dijo "Ahora no"). Dominios = el link (`duDominioAbre`, hoja completa). **La ruedita de las 3 rayitas se QUITÓ** (solo la X): a Cuenta se entra con la foto de Inicio.
- **Información de tu tienda** (`openBusinessForm` en celular = vista `negocio`, `duNegocioHTML`, captura de Shopify): foto de la tienda, nombre, teléfono (ES el WhatsApp de los pedidos) y la dirección SOLO de la sucursal ELEGIDA (nunca la de otra), en ese orden (lo dio el usuario). Sin giro (se conserva). Cada casilla se escribe en su hoja completa (`duHojaDato`: úsala para cualquier dato suelto nuevo). PC sigue con su formulario. La dirección se elige ARRASTRANDO el mapa con el pin quieto en medio (`duNegMapa`, lo pidió el usuario); al guardar queda escrita y con lápiz a la derecha (mover en el mapa o corregir a mano). La de la sucursal 1 también es el punto de donde se mide el envío.
- **Categoría y Nueva categoría** del producto = pantalla completa (`duPfCategoria`, `duCatForm`); **Categorías** (3 puntitos de Productos, `duCats`) lleva la misma pantalla: tocar = nombre, presionar = eliminar, rayitas = orden. La vieja (`openCategoryManager`) queda solo en PC; la nueva se abre encima, con el teclado y sin deslizarse. Cancelar y Guardar aparecen y se van con animación (`m.toco`).

- **Cobros con tarjeta de los NEGOCIOS** (28 dic, capturas de Shopify Payments; no es la membresía): en celular `stConnect` abre la vista `cobros` (`duCobros`, `.du-cbr`): 5 pasos con el diseño de la app (a nombre de quién, negocio y cómo sale en el estado de cuenta, datos, dirección, CLABE) y 7 si es empresa (+ dirección fiscal y dueños de 25% o más; `duCbPasos`) y luego Stripe SOLO para confirmar. La función `stripe-negocio` (action `datos`, archivo `datos.ts`) crea la cuenta YA LLENA; después de abrir el link Stripe ya no deja escribirla, por eso "Volver a llenar" crea otra. El usuario eligió NO pagar: `controller` se queda con fees `account`, losses y requirement_collection `stripe` (hacer TODO en pantallas propias cuesta $35 al mes por negocio y él respondería por las deudas). Lo escrito y el paso se guardan SOLO en ese celular (`vp_cobros_borrador`, `duCbGuarda`; lo pidió el usuario) y se vuelve a poner solo: se borra al terminar en Stripe, al cerrar sesión y a los 7 días. NUNCA en `mesa_…` (se sube a la nube) ni en registros. Transición `duPuente` (Shop UI → Stripe) y regreso `duCobrosVuelve`. PC sigue igual. **Conectar Stripe y Finanzas NO son de Premium** (28 dic, celular y PC; la Tienda digital sí). Los botones de los pasos van ABAJO, arriba de la barra: con poco se quedan pegados ahí y con mucho bajan con lo escrito y terminan en el mismo lugar (`min-height` de `.du-cbr`), sin `fixed`. Botones y barrita NEGROS; Siguiente GRIS `#DADADC` hasta que está todo (lo pidió: única excepción a "nada de botones grises") y al tocarlo carga .7 s con las bolitas blancas (`duCbCarga`). Detrás de la barra, blanco liso sin difuminado (`.du-cbr-w`). "Te falta confirmar" SOLO si ya llenó los pasos (`payments.st.datos`). Animaciones (28 dic): el paso que se va sale (`duCbSaca`) y el nuevo entra, casillas que se abren empujando (`duCbTipo`), aviso que baja (`duCbEnsena`) y palomita que se dibuja (`duCbCelebra`); respetan `duCalma`.

- **Finanzas en celular** (28 dic, capturas de Shopify; `duFinHTML`, `.du-fin`; manda sobre lo de Stripe de abajo): "Saldo de pagos" (disponible) y, en su cuadrito con reloj, lo que está EN ESPERA; "Ver pagos". La tarjeta "Pagos con tarjeta activados" se QUITÓ: arriba a la derecha va un círculo con − (apagar o desconectar; + si están apagados). Vio opciones de otro acomodo para Historial, Pedido, Estadísticas y Finanzas y prefirió dejarlas como están. Sin 3 puntitos, impuestos ni botón de actualizar. Sin activar: `cobros.webp` (cristal: cuenta y dos tarjetas, la de enfrente AZUL, ya no verde; SIN credencial, la quitó; si cambias un dibujo súbele el `?v=`: sw.js lo sirve de la copia) y "Activar pagos con Stripe". Las pantallas "Te falta confirmar" y "Stripe está revisando" se QUITARON: ese aviso va en este mismo cuadro con 3 pasos animados como los de Tienda digital (`.du-aro` / `.du-hilo`). Mientras Stripe revisa (`st.rev`) NO hay botón; solo si le falta algo (`st.datos` sin mandar, o `st.mas` = Stripe pide más, `falta` en la función; si agregas algo a `payments.st` ponlo también en `mdCleanPayments`, si no se borra). "Ya puedes cobrar con tarjeta" se quita SOLA a los 2.8 s y sigue a Finanzas, sin botón Listo NI "<" (`duCbListoVa`); "Retirar a mi banco" = hoja `duRetira`: "Retiro en camino" SOLO si Stripe respondió `ok` y no `failed` / `canceled`, si no dice que no se hizo y por qué; Retirar e Intentar otra vez se dejan PRESIONADOS (`duPresiona`) (PC: `stFinRetirar`); los pagos se activan solos. La transición a Stripe dura 2.4 s y al final se juntan (`duCbUne`).
- **Historial de pagos** (`duPagos`, 28 dic) = HOJA con X que también se quita jalándola hacia abajo (`m.jala`: desde el título o desde la lista ya arriba). NO se parece al de pedidos: por día, en tarjetas, SOLO el monto y la hora (y "Devuelto" si aplica), sin buscador. Tocar o dejar presionado un pago: "Devolver $…" o "Devolver una parte"; siempre pregunta antes. Trae todos (action `pagos`, de 100 en 100).
- **Cobros, "<"** saca de la sección desde cualquier paso (lo escrito se queda guardado); el paso anterior es el botón Atrás de abajo. Con el teclado abierto, deslizar lo cierra.
- **Letra del producto y de TODAS las hojas = Instrument** (28 dic, lo último): ya no Schibsted (se borró); títulos del producto como "Prepara tu tienda" (19.8px, 600) y los de categoría en Productos 21px, 600 con -.02em, y el nombre de cada producto en 600 (lo último; manda sobre el 500 de arriba). Manda sobre lo de Schibsted de abajo.
- **Finanzas al cargar**: bolitas NEGRAS (también en Ver pagos) y, al llegar, el saldo aparece contando y lo demás SALE de ese cuadro hacia abajo (`duFinSale`; nada sube desde abajo), una sola vez.
- **Cobros, dirección**: el número de la casa es OPCIONAL y la calle puede ser solo un número ("12"): a Stripe va "Calle 12 S/N". No pidas un mínimo de letras. La función escribe en sus registros SOLO los nombres de lo que Stripe todavía pide (`datos: Stripe todavia pide`): míralo ahí para saber qué agregar.
- **Cobros, paso 1**: solo "A mi nombre" y "De una empresa" (quitó organización). "Activar pagos con Stripe" NO lleva bolitas en el botón: sale `duCubre('', '')` (pantalla completa de carga, segundo y medio, con las bolitas NEGRAS: solo esa pantalla) y luego los pasos entran. Siguiente carga 1 s (manda sobre los .7 s).
- **La app se actualiza sola** (`duNueva`): al volver a ella compara el `?v=` de vendo-duet.js con el publicado y, si no se está haciendo nada, recarga y regresa a la misma sección. Por eso SIEMPRE sube ese `?v=` al publicar.
- **No repitas nombres de función en vendo-duet.js**: `duPuente` se definió dos veces y la segunda tapaba las hojas al escribir en iPhone. Revisa con `grep -o "^function [A-Za-z0-9_]*" vendo-duet.js | sort | uniq -d`.
- **La app se llama "EatShop Panel" (la del negocio) y "EatShop" (lo que ve el cliente en el menú, "Hecho con EatShop" abajo)** (28 dic, lo último; manda sobre MyShopy, VendoPlus, Shop UI, Duet UI y NVO Plus). Escríbelo así. NO cambian: el dominio, el correo de soporte, las claves, ni `metadata.origen`. El LOGO (29 dic, lo eligió el usuario) es la E de hamburguesa (`marca/eatshop-*`): EatShop Panel = fondo BLANCO con la E azul (`icon*`, `favicon*`, `apple-touch-icon`); EatShop, lo del cliente = AZUL con la E blanca (`eatshop.svg`, `eatshop-180.png`, `og-image.png`). La V ya no se usa. La letra `Marca` (`inter-marca-800c`) solo trae las letras de EatShop Panel.
- **Barra: la CASITA es la pantalla principal (`inicio`, los diseños; va primero) y la TIENDITA su tienda (`menu`)** (28 dic, lo último). La app ABRE en Inicio y Atrás regresa ahí (`vpInicia()`; se probó abrir en su tienda y pidió regresarlo).
- **Dibujos de CRISTAL** (como Clientes y Finanzas; manda sobre "SIN DIBUJOS" de arriba): `v_productos` (también en Productos vacío, el MISMO), `v_tienda`, `v_disena`, `v_dominio` en los 4 pasos de Prepara tu tienda. Se hacen en `marca/comida-3d/uno.py`. Escanear con IA lleva `v_escanear` (celular leyendo un menú; SIN estrellitas de IA), los dos botones y los consejos abajo (28 dic, lo último).
- **Inicio va TODO en blanco puro `#FFFFFF`**: las secciones SIN marco, filito ni sombra y sin colores (`DU_COLOR` se borró). Solo los celulares de adentro llevan su orilla finita, para que se vean mientras estén en blanco.
- **Los dibujos llevan COLORES DE VERDAD** (puerta de madera, cadena de metal), nada de morado en cosas que no lo son. Si cambias uno, súbele el `?v=`.
- **Inicio en iPhone va SIN scroll-snap SIEMPRE** (`html.du-ios`; 28 dic, lo último, manda sobre lo de arriba): Safari peleaba con el código y la regresaba. Al soltar se decide a cuál va (`du.va.a`), `duPagina` la lleva con el deslizamiento animado del celular y `para` la vuelve a llevar a ESA si algo la desvía. No regreses el imán ni dejes que el vuelo decida solo.
- **Inicio en Android**: con impulso lo lleva TODO el celular con su scroll-snap; `duPagina` solo si se suelta sin impulso (`solo` en `duDesliza`). NUNCA cambies `overflow`, `scroll-snap-type` ni `scroll-snap-align` con el dedo puesto o al soltar (trababa o brincaba), va siempre `du-lento` (sin vidrio) y nada de escuchar `touchend` / `touchmove` sin `passive` en `document`. Tocar para detenerla no abre el diseño de abajo.
- **Un celular ACOSTADO sigue siendo celular** (`vp-cel-pre` en index.html: `matchMedia('(max-width:699px)')` responde según el aparato). Antes, al enderezarlo salía el diseño antiguo. Para saber si es celular usa siempre esa pregunta o `vpCasa()`, nunca `innerWidth`.
- **Las 3 rayitas solo suben al ENTRAR**, no al regresar (`du.sale`). "Actualizar la app" abre en Inicio.
- **Regresar = UN paso y en la posición en que se dejó** (`duEmpuja`: `du.ys`, `du.prof`), con el "<" y con el Atrás del celular. Lo que se abra nuevo de lado usa `duEmpuja('du-entra' / 'du-sale')` y ya sale así.
- **Historial de pedidos va en las 3 rayitas, ya NO en Cuenta** (28 dic; manda sobre lo de arriba); "<" regresa a las 3 rayitas. `guardado.webp` también es de cristal (tres menús, el de enfrente con pizza).
- **Cuenta va en dos grupos** (28 dic): "Datos de la cuenta" (Contraseña, Datos y privacidad) y "Otras configuraciones" (Impresora, Avisos de pedidos, Pantalla siempre encendida, Idioma, Actualizar la app), que son de CADA celular: `duCel()` / `duCelPon()` en `vp_este_cel`, NUNCA en una clave `mesa_`. `mesa_print` ya no se sube a la nube. Impresora usa el motor de siempre (`printer…`); el iPhone solo imprime con AirPrint y así lo dice.
- **Cobros**: Siguiente e Ir a Stripe pasan AL INSTANTE, sin bolitas. Con el teclado abierto la pantalla NO se mueve con el dedo; se cierra tocando afuera (manda sobre "deslizar lo cierra").
- **Limpieza** (28 dic, la pidió): se borraron las pantallas viejas SOLO de celular (Caja, teclado propio, Empleados `emx/emf`, ficha del cliente `cfx-cel`), sus estilos y fotos y letras sin usar. Lo de abajo que hable de eso ya no aplica en celular. **PC y tablet NO se tocan** y siguen con todo el diseño antiguo. Recibir pedidos ya se rediseñó en celular (30 dic).
- **Fluidez con ahorro de batería** (28 dic): lo que se mueve con JavaScript baja a 30 cuadros; lo que desliza o anima el navegador no. Por eso las hojas (`duHoja`) se jalan con DESLIZAMIENTO PROPIO: `.du-hj.nat` es lo que se desliza, en reposo está hasta abajo y `translate` en la hoja lo compensa (no se lo quites ni uses `translate` ahí). Con algo sin guardar se apaga y usa `arrastra`. Bolitas: en `du-lento` van con `el.animate`. Presionar y acomodar renglones: `el.animate` en todo MENOS iPhone (`DU_IOS`, letras dobles).

- **28 dic, lo último (manda sobre lo de arriba y abajo):**
  - **Agregar / editar producto**, acomodo PROPIO (para no parecerse a Shopify): Estado; foto a la izquierda y a su lado Nombre y Precio (`.du-pf-dos`); Descripción; Categoría; Inventario. TODO se escribe en su hoja completa, también el Nombre (`duPfNombre`). Sin título Multimedia ni foto chueca. Vacío dice "Nombre" y "Precio".
  - **Iconos de las 3 rayitas** (`DU_MIC`) dibujados para EatShop: no los copies de Shopify.
  - **Descuentos en celular** (`duDesTipos`, `duDesForma`, `.du-ds`): vacío con `descuentos.webp` (dos etiquetas de cristal, la de enfrente VERDE VendoPlus `#16C15B`, no verde limón, con % blanco y SIN hilo; grande, se probó chica y no); en las 3 rayitas, la etiqueta de siempre, "Crea tu primer descuento" / "Crea promociones con ofertas y descuentos"; 5 tipos en este orden: productos, toda la tienda, 2x1 & 3x2, valor ($) y **Envío gratis**, con descripciones PROPIAS de UN renglón cortito (las de Rappi se quitaron para no copiar) e iconos RELLENOS de Phosphor (licencia MIT; no quiere iconos dibujados por IA); arriba el botón "Crear descuento" desde que entra, sin interruptor de activo; Eliminar SOLO al editar; las fechas con el calendario de Estadísticas (`duEsCal(…, { titulo, a, b, desde })`) (`type:'envio'`, `promoEnvio`; en el servidor `vendo_promo_envio`: si cambias una regla, cambia las dos). PC sigue con Promociones y no enseña Envío gratis.
  - **Sucursales SOLO dueño o quien tenga el permiso `sucursales`** (Administrador sí, Personal no). El Personal ve en ese lugar **"Se acabó"** (`duAcabo`, `p.soldOut`): se publica con existencias 0 y NO toca `p.stock` (usa `llevaStock(p)` para descontar o regresar). El Personal abre en la Tienda y ve los menús, puede guardarlos y compartirlos, no usarlos. La sucursal elegida es la del celular para todos.
  - `clientes.webp` = DOS personas del vidrio claro de siempre (las probó en azul y naranja y no). "Crear cliente" NEGRO. Escanear con IA va SIN dibujo.
  - **Crear pedido**: Productos primero, luego Detalles de contacto. **Estadísticas**: las 2 gráficas, Desglose, las tarjetas (brutas, pedidos, ganancia) y hasta abajo Lo más vendido. **Usuarios se llama "Personal"** en celular. **Dominios** (29 dic): SOLO el nombre y su lapicito, que entra a "Editar dominio" (vista `dominio`): se escribe ahí mismo (`duDomiGuarda`). Comprar un dominio propio se puso bloqueado y lo quitó: no lo regreses.
  - **Inicio en iPhone, al detenerla con el dedo NUNCA va en contra**: cuenta solo el dedo (`changedTouches`) y el último jalón (`rumbo`), jamás lo que se movió la lista sola (`delante`). Pruebas: vuelo, corta, vuelta.
  - **Casilla invisible del teclado** (`duFocoY`): en las hojas hay que sumarle su `scrollTop`; si no queda fuera de la pantalla y la hoja "se va pa arriba" sin teclado.
  - **El celular abre con su copia** (sw.js, `CEL`): la versión nueva se baja por detrás, solo cambia cuando está completa y la app se recarga cuando no se usa (`duBajaNueva`). PC y tablet siguen pidiendo todo al servidor. En celular las imágenes se bajan solo al verlas. La letra VPInter ya NO va en base64: `duet/fonts/vpinter-*.woff2`.
  - **Publicación comprimida**: GitHub publicaba después la copia SIN comprimir y ganaba. `publicar.yml` ahora espera a que esa termine. Lo ideal sigue siendo que el usuario ponga Settings → Pages → Source = "GitHub Actions".

- **AZUL en lugar de morado en TODA la app de celular, el acceso y los términos (29 dic, lo último; manda sobre todo `#5433EB` y "morado" de arriba y abajo):** fondos, botones, interruptores y gráficas `#2B90FF`; letras `#0F78E6` (para que se lean sobre blanco); oscuro `#1168C9`; claritos `#E4F1FF` / `#A9D3FF` / `#7CBBFF`. No cambian: los botones negros, el verde de Elegido / Activo ni el morado propio de Stripe.
- **Los avisos de confirmar (`askConfirm`) en celular salen con el cuadro nuevo (`duAlerta`)**; la hoja vieja con el triángulo le pareció fea.
- **"No se pudo guardar" con internet**: lo causaba el SERVIDOR: las reglas de `user_data` y de las fotos piden `has_access()` (prueba gratis o Premium vigente), así que al vencerse la prueba la nube dejaba de guardar TODO de esa cuenta. Se quitó (migración `guardar_siempre_sin_premium`, lo autorizó el usuario): cada quien guarda SIEMPRE lo suyo. Publicar el menú sí sigue pidiendo `has_access()`. No lo regreses.

- **Términos, Aviso de Privacidad y Eliminar cuenta** (29 dic): las tres con el MISMO diseño, `vendo-legal.css`. `privacidad.html` es la misma página de Términos abierta en el aviso (textos en `vendo-legal.js`); `eliminar-cuenta.html` lleva su formulario (FormSubmit). Esos dos links están dados en las tiendas de apps: no los borres ni les cambies el nombre. La hoja (`vendo-hoja.js` + `vendo-hoja.css`): `duet/` tiene un candado (Content-Security-Policy); sin `frame-src 'self'` sale vacía, y ahí NO sirven estilos puestos desde JavaScript.
- **Logo en el acceso** (`duet/`, `#marca .icono`): la E azul en su cuadro blanco, arriba de "EatShop Panel"; entra y sale con el nombre.
- **Premium en celular** (29 dic): TODO se prepara gratis (productos, Stripe, Personal, dominio); se paga al FINAL, al elegir el diseño (botón "Activar", `duUsar`) o en "Activar mi tienda". Por eso **Diseña tu tienda es el paso 4** y el dominio el 3. Sin comparar planes: vista `plan` (`duPlanHTML`) → vista `pago` (tarjeta de Stripe, motor `abrirPago` de vendo-premium.js) → "Ya eres Premium" (si todo está listo, activa la tienda ahí mismo). Facturación sin pagar = esa misma pantalla con Contratar; pagada, como estaba. `VPPremium.abrir` en celular va a lo nuevo; PC sigue con sus planes.
- **Semana gratis de Premium** (29 dic): ponen su tarjeta en Stripe, hoy pagan $0 y a los 7 días se cobra sola. `vp-suscripcion` con `prueba:true`: SetupIntent → al confirmar crea la suscripción con `trial_period_days`. Una vez por cuenta y nunca a quien ya tuvo Premium (`lePrueba`, en el servidor; en la app `duPrueba`). PC sigue cobrando al momento. Sin lista de lo que incluye (los 4 puntos le parecieron engañosos).
- **PENDIENTE, NO SE OLVIDE (lo pidió el usuario): la misma semana gratis en Google Play** (tarjeta, $0 por 7 días y luego cobra). Él crea la oferta en Play Console; entonces se quita el `!window.PlayPay` de `duPrueba` y se revisa que la app compre CON esa oferta (`offerToken`). **Cancelar Premium**: 3 puntitos arriba a la derecha de Facturación (`duFactMas`); con tarjeta se cancela ahí (sigue hasta el fin de lo pagado y se puede reactivar), lo de Google Play abre Google Play. Quien cancela y regresa ya NO tiene otra semana gratis.
- **Confeti** (`duConfeti(c)`, 29 dic): sale DE EN MEDIO (del círculo) y cae girando; nunca el que cae de arriba. Va en Cobrado, al contratar Premium y al activar la tienda.
- **SIN ZOOM en nada que se anime (30 dic)**: el encabezado, la barra, Tienda digital y Descuentos ya no llevan `zoom:.9` (en iPhone, al entrar o regresar, las letras salían grandes y luego chicas). Llevan sus medidas ya por .9, al final de vendo-duet.css. Solo los pedidos viejos (`mdi*`) siguen con zoom. No pongas `zoom` en pantallas nuevas.
- **Un diseño por dentro** (vista `diseno`, `duAbrir`, 30 dic, lo último): SUBSECCIÓN normal, entra DE LADO como todas, con "<", nombre en medio, corazón; arriba la descripción y a su derecha un botón CHICO y blanco (Activar / Usar: el negro grande no le gustó), fotos grandes, y abajo "Términos y condiciones" y EatShop Panel en azul. Ni círculo azul ni creciendo desde el celular (los dos se quitaron). Tampoco Contratar lleva entrada propia. Nada de cuadros fijos a pantalla completa: en iPhone dejan blanca la zona de la dirección.
- **Imágenes** (30 dic): `duAdelanta` baja los dibujos y hace las miniaturas con la app abierta y quieta. Los 4 pasos usan `v_*_s.webp` (270px). Un dibujo nuevo va a 3 veces el tamaño en que se ve, no más.
- **Finanzas**: "Retirar a mi banco" va a la derecha del saldo, en la misma fila. **Dominios**: se toca TODO el renglón; el paso "Agrega un dominio" entra directo a escribirlo (vista `dominio`).
- **En celular TODO es gratis menos ACTIVAR el menú** (30 dic): personal sin tope y ventas sin el límite de 300 (`usersLimitReached`, `ventasMes` con `enCel()`; PC sigue con sus límites). Solo los escaneos con IA siguen con 3 gratis al mes. Contratar, pagar y "Ya eres Premium" van SIN lo blanco detrás de la barra (`.du-cbr-w` queda solo en Configura tus cobros).
- **Correo de contacto: `contacto.eatshop@gmail.com`** (29 dic; manda sobre `soporte.vendoplus`). El dominio sigue siendo vendoplusoficial.com hasta que el usuario compre eatshopoficial.com: no cambies `CNAME` antes, se cae la página.
- **Bienvenida** (`duet/`): 10 objetos girando; sin taco ni papas (los quitó), con `moneda`, `impresora` (con su ticket) y `bolsa` (con el logo), hechos en `uno.py`.

- **DISEÑOS: LO ÚLTIMO (29 dic en UTC; manda sobre todo lo de abajo y arriba)**: se BORRARON Salón, Brasa, la sección Restaurantes, sus fotos y letras, y el diseño ANTIGUO del menú (Catálogo, Clásico y Visual). `WB_PLANTILLAS` está VACÍA hasta que el usuario mande los suyos (no inventes); el motor, `wconfig`, `weditor` y `wedita` se quedan listos para ellos.
  - **Un diseño por dentro** (vista `diseno`, video del usuario): el diseño completo se desliza DENTRO de su cuadro (`.du-di-v`) con esquinas RECTAS y abajo, quieto, el botón a lo ancho "Usar este diseño" (o Quitar | Modificar). Sin barra de abajo, fotos ni descripción. **Los que están en blanco NO se pueden usar** ("Próximamente"; `mdCfg` borra `du` si no existe la plantilla). **Quitar** = `wbQuita`.
  - **Inicio no va todo de 2 en 2**: cada sección lleva arriba uno ancho como banner y abajo otras formas (`.du-geo` g0 / g1 / g2). "Ver todo" igual (`gv`).
  - **Los 4 pasos van UNO POR UNO**: los que siguen salen apagados y al tocarlos avisa (`duPasoCerrado`). El 4 abre el diseño elegido.
  - **Página del cliente sin diseño = base BLANCA** (`cgRender`: nombre, categorías, lista con foto cuadrada, canasta negra; carrito y pago `.wbx-base`). La ven también en PC.
- **LOS MENÚS, LO ÚLTIMO (31 dic; manda sobre lo de abajo)**:
  - **Nada elegido al entrar** (servicio, pago, hora, tamaño, con cuánto pagas) y lo elegido NUNCA relleno de negro; en Terminar y pagar y Método de pago va SIN contorno (31 dic, lo último): solo se llena la bolita, y ahí NADA lleva contorno ni caja (opciones, Elegir, flecha, icono del negocio); solo quedan las rayitas que separan. Letras delgadas ahí (500) y métodos de pago en CÍRCULOS lisos del color del diseño con icono relleno (se probaron 3D y de colores: "se ve como IA"). Se probó con letras y botones más chicos (14.5px) y pidió regresarlo: no lo achiques. Clásico: TODO blanco puro, productos SIN contorno ni sombra y divididos con una rayita de 1px, sin raya bajo el buscador, banner y fotos CUADRADOS y nada vuela al carrito y la hoja baja al instante. En NINGÚN menú se pone gris lo de atrás al entrar o salir una pantalla. El producto abre y cierra como UNA hoja completa desde abajo (`TR.prod='hoja'`), sin que la foto vuele aparte ni el menú se encoja (le pareció "dispersionada"). "¿A dónde te lo llevamos?" (`V.dom`) lleva el estilo de Terminar y pagar. Al elegir nada se recorre: `pinta(1)`.
  - **A domicilio abre SU pantalla** (`V.dom`: dirección, alfiler del mapa y referencia); queda elegido hasta que la guardan. "Con cuánto pagas" en UNA fila (máx. 4).
  - **Prepara tu tienda son 4 pasos** (productos, información, datos del menú, diseño): el link YA NO es requisito para activar (31 dic). Se crea solo (`mdActivate`) y se cambia en Dominios. Manda sobre lo de abajo.
  - **Datos del menú** (vista `datosmenu`, `.du-dm`, `dm…` en vendo-web-negocio.js; 31 dic): sección APARTE de Información de tu tienda (lo pidió): es el paso 3 de Prepara tu tienda (dibujo de cristal `v_datos`) y, con la tienda activa, se entra SOLO por la ruedita. ÚNICO lugar de servicio, envío, pagos y horario. SIN tiempos de entrega ni en los menús (los quitó: cada platillo tarda distinto). Tarjeta lleva interruptor y abre abajo UNA casilla chica como la CLABE, "Cobra con tarjeta en tu menú con Stripe" (el cuadro grande con botón negro rompía la estética) (`dmFinanzas`; el "<" regresa aquí, `du.deFin`). "Con horario" abre su HOJA (`dmHorario`, X o jalándola), no se despliega; arriba se cambia entre Horario | Días libres (`.du-hor-p`, cada uno su pantalla; `hours.esp`: fechas libres o con otras horas; `mdDiasEsp` las aplica en toda la app). Se guarda sola, sin botón. Lo nuevo va en `mdCfg().menu` (`mdCleanMenu`: mesa, minimo, km); el costo por km es `delivery.rates`. FALTA que los menús lo usen: se hace al conectarlos con pedidos de verdad.
  - **TODOS los diseños: carrito (solo productos, cada uno con su estilo, y `kba()` abajo: Subtotal | Realizar pedido) → `V.caja` "Terminar y pagar" → `V.pago`** (acomodo de sus capturas de Rappi, UNA sola en m.js / base.css `.k…`, con `--xh`, `--xb`, `--xr` y `--kh` / `--kr` / `--kc` de cada diseño). **LO ÚLTIMO (31 dic): de Terminar y pagar en adelante (caja, dirección, mapa, método de pago, pagar y recibido) TODOS se ven IGUAL, blancos como Clásico (`.kx`, `esK`), Grafiti incluido; hasta el carrito cada quien su estilo. Solo Fotos e historias (`window.KIG=1`) conserva sus colores. El botón del carrito dice "Realizar pedido", no Continuar.** **Se probó ahí el estilo azul de EatShop con tarjetas y pidió regresar al blanco y negro: no lo regreses. Tarjeta / Transferencia / Efectivo (`V.pagar`, `.kpg`) van en renglones, SIN dibujo de tarjeta, y NO vacías: arriba el total grande y abajo "Tu pedido" con fotos y total, SIN la dirección (`khe`, `kpe`); la letra que elijan para los títulos NO entra de Terminar y pagar en adelante; ya no dice "Pasas a recoger" en ninguna; Método de pago lleva SOLO el total de arriba y las opciones (31 dic: quitó ahí Tu pedido). "Con cuánto pagas" = puro texto, sin gris; lo elegido más negro. La bolsa no brinca al recibir un producto, en ningún menú.** en Pizza rápida la entrega ya se eligió (`KS=0`); horas para recoger = `KH`. SIN cupones, regalo, recibo en la puerta ni entrega estimada. Iconos de Phosphor: pidió copiar los de Rappi y NO se hace (son suyos); él hará los suyos.
  - **Grafiti (1 ene)**: la lista SÍ rebota al llegar al tope y la barra de arriba va `fixed` y BLANCA (ya no negra); hora y zona de la dirección BLANCAS (`window.CLARO`); productos juntos por categoría con título, índice pegado con la mancha negra que se desliza (`mancha`), nada vuela al carrito, producto con nota (`S.n`, sale en el ticket de todos; cada nota es SU renglón: `guarda`, claves `ta1`, `ta1~1`…; para el platillo de un renglón usa `bas(k)` y para cuántos lleva `num(id)`) y carrito chico con Realizar pedido pegado abajo (`.pie`).
  - **Pizza rápida (1 ene)**: Entrega y Recoger ya no se despliegan, cada una abre SU pantalla con el estilo de la pizza: Entrega (`V.ubi`) = sus ubicaciones guardadas en ese celular (`eat_ubis`; vacío = Agregar ubicación, `V.ubn`) y Recoger (`V.loc`) = los locales del negocio (`NEG.sucs`, solo los que tienen dirección), SIN preguntar la hora ni iconos. Al tocar un local o una ubicación entra DIRECTO al menú: nada queda seleccionado ni hay botón Ver el menú. Nueva ubicación = UN cuadro con renglones chicos (dirección con Mapa a un lado, referencia, Guardar como: Casa | Trabajo | Otra en puro texto, SIN marcos; lo elegido solo cambia de color). La pizza grande es `pz3b` (recortada sin plato; una foto cambiada lleva NOMBRE nuevo: el celular guarda la copia). El local elegido sale en el ticket.
  - **Grafiti, lo último (31 dic; manda)**: fondo NEGRO (menú, producto y lo de abajo, también detrás de la dirección); la barra de arriba del menú también NEGRA; lo único blanco es la parte de EatShop (la hora y sus botones, `CLARO`). Portada (la del menú y la del diseño): muro negro (`f/muro.webp`), tira roja rota atrás del platillo y letra amarilla. El + abre el producto completo y en el menú NO hay − 1 +. En el carrito la nota se escribe en su mismo renglón (`S.x.nl`), sin abrir otra vez el producto.
  - **Nombres de los diseños = los del NEGOCIO de muestra** (1 ene, lo último): en la app el diseño se llama igual que en su portada (Sobremesa, Calle Brava, antojo.club, Aurelia, Hanami, Café Lunar, dulce lío, Brota). Ya no Blanc, Asfalto, Feed… Él les sigue diciendo por su nombre de antes.
  - **Nombres de los NEGOCIOS de muestra** (1 ene, pidió mejores): Sobremesa (28), Calle Brava (01), antojo.club (11), Aurelia (05), Hanami (06), Café Lunar (08), dulce lío (10), Brota (07). Van en `MARCA` y en las portadas.
  - **Sushi (06, Hanami) es CLARO** (1 ene; ya no negro): blanco, rojo `#e5383b`, rosa de cerezo y cada categoría con su color. **Portadas (1 ene, lo último)**: TODAS llevan el mismo estilo: la comida grande recortada y el nombre, sin celulares dibujados. antojo.club (11) = EL MENÚ TAL COMO SE VE POR DENTRO y sin aplastar (ancha: nombre, historias y me gusta a la izquierda, la foto completa a la derecha); se probaron abanico, cuadrícula, celular, blanco con círculo y los colores de Instagram: no. Sus clases son `pg…`: con `.po` (que también es la publicación del menú) los estilos se colaban y desaparecían las fotos de adentro. Aurelia (05) es BLANCA, nunca negra ("es elegante"): filete en plato blanco (`c/plato`), igual en la portada y al entrar al menú. **dulce lío (10) es de PANES DIFERENTES** (`c/pan1` a `pan6`) y AZUL CIELO `#b9dcff`: ni rosa ni donas.
  - **Diseños termina en Postres y panaderías**, con Saludable y fresco debajo: las dos últimas secciones son UNA sola parada (`duJuntas`).
  - **Producto sin foto = BLANCO con el icono de foto** (`SINF`, `DU_SINF`), nunca gris ni café con la letra. Pensó en quitar el fondo de las fotos desde la app y dijo que mejor no.
  - **Quedan 8 diseños, UNO por sección (1 ene, lo último)**: quitó Pizza rápida (03), Tablero (12, tipo Pinterest), Barra de café (21), Playlist (26, tipo Spotify) y Omakase (19); no los regreses (lo de Pizza rápida de arriba ya no aplica; está en git, commit 0ce2291). Secciones con títulos AMPLIOS, SIN descripción abajo (la quitó; `DU_TIPOS`): Multiusos, Comida callejera, Estilo redes sociales, Elegantes, Sushi y comida asiática, Cafeterías y desayunos, Postres y panaderías, Saludable y fresco. Fotos e historias lleva nota en cada platillo (el globito de la foto pide uno con nota; en el chat, "Agregar nota"). La portada de Grafiti es un PLATILLO ESPECIAL (`bro`, brochetas de pulpo y camarón en su tabla; le gustó y va también en la portada del diseño); se probó una hamburguesa y otra de tres pisos y no las quiso.
  - **Tocar otra vez lo elegido lo QUITA, en todos los menús** (1 ene): entrega, hora, método de pago, con cuánto pagas, tamaño, leche, personas, Guardar como. Una opción nueva se hace igual (`data-set` ya lo trae). Las pestañas de categoría no.
  - **Con el teclado abierto no se desliza nada**; se cierra tocando afuera (`.zte`, `para`). Al tocar una casilla de un menú PRIMERO sube a su lugar y luego recibe el teclado (`lleva`, casilla invisible `.zfo`), y la barra de abajo se esconde (`tapa`): si no, el iPhone empuja la página y el título queda detrás de la hora.
  - **El nombre del negocio sale solo en TODOS los diseños** (`MENU.neg({nombre})`, `ponNom`, `ALIAS`); sin nombre, el de muestra. Las portadas son imágenes y conservan el suyo.
  - La foto de un producto que crece (`heroe`) es un canvas, sin parpadeo: no la regreses a `<img>`. En pantalla completa la página de atrás va quieta (`duDiFija`, `M.fija`).
  - `clientes.webp` = las DOS personas de vidrio transparente (la agenda azul con corazón le pareció infantil; 31 dic, lo último) y `descuentos.webp` = un % verde grande (la etiqueta parecía botella). Manda sobre lo que diga abajo.
- **EL LÁPIZ DE UN DISEÑO = PANEL A LA DERECHA (30 dic, quinta vuelta; manda sobre lo de abajo de la pantalla completa)**: al editar, el menú se hace chico (`scale`, `duDiMide`; adentro nada se vuelve a acomodar) y lo BLANCO queda arriba (los botones de siempre) y a la DERECHA (`.du-di-l`, `duDiLado`, ancho `duDiAncho`): Secciones | Banner | Texto | Letras | Colores. Tocar un texto, foto o agregado enseña ahí sus opciones; el texto se escribe ARRIBA, encima de los botones (`.du-di-e`), para que el teclado no mueva nada.
  - **Lo último (31 dic; manda)**: sin botón Secciones (es **Agregar**, con las 6 secciones directo) ni banner de Aviso / Envío gratis. **Eliminar** quita TODO lo agregado y regresa a la lista de donde salió y a la altura en que estaba (`duDiBorra`, `s.antes`); **Quitar foto / Quitar texto** quitan SOLO eso (`duDiQuita`, foto quitada = `'-'`) y se pueden volver a poner. Horario = el de Datos del menú, no se escribe ahí (`duDiHor`; también el "Abierto de…" de los diseños, `duDiHoyAbre`). Dónde estamos = dirección y mapa chico de verdad a la derecha, sin botón Cómo llegar. Síguenos = iconos de VERDAD de cada red (simple-icons), centrados; SIN interruptores: se toca uno y se quita con el botecito, los demás se acomodan. **El botecito rojo va junto a donde se escribe** (`duDiTira`) y quita cualquier texto, también los del diseño (menos los de un botón); las partes del diseño con su "Eliminar portada" (`duDiParte`) y todo se regresa en Agregar → "Lo que quitaste". Acomodo: izquierda, centro o derecha en TODO, también los textos propios del diseño (`s.a`, `alinea` en m.js, `duDiAcomodo`). Sin "Toca una red para…" (lo quitó). Tamaño de los iconos hasta arriba del panel, en UNA fila: barrita y número que se escribe (`duDiMedida`, `b.z`). Con el lápiz, lo editable va SIN bordes (solo lo elegido lleva contorno azul, y se quita tocando fuera, SIN agarrar lo que se tocó: `M.fuera`) y lo que NO se edita en gris claro (`grises`, `data-zn`), también los nombres de las secciones del menú: son sus categorías de EatShop (`DECAT`). Abajo del panel va "Restablecer" (`duDiCero`): todo el diseño como nuevo, siempre pregunta antes. Sin textos de ayuda en el panel; en Banner las muestras van sin nombre (se deja su espacio) y en Letras "Títulos | Textos" es UN solo óvalo con rayita en medio, sin otro óvalo adentro. En Colores, "Restablecer".
  - Los agregados viven en `menus/m.js` (`ZB`: 3 banners, 4 textos, 6 secciones; `LET`: 16 letras que ya trae la app; `hoja()`: colores y letras) y sus estilos en `menus/base.css` (`.zb`). Usan la letra, colores y orillas de CADA diseño (`--xh`, `--xb`, `--xk`, `--xr`). Cada `dNN.html` dice sus partes en `ZV` (entre ellas caben): un diseño nuevo TIENE que llevarla. Los platillos no se mueven ahí.
  - Lo guardado (`mesa_du_menus`): `t` textos, `i` fotos, `c` colores, `s` tamaño / color / letra de un texto, `f` letras, `x` partes ocultas, `b` agregados.
  - `menus/` se edita DIRECTO (ya no se genera): al cambiar m.js o base.css súbeles el `?v=` en todos los `dNN.html`, y el de `dNN.html?v=` en vendo-duet.js.
  - **Dibujos de pantallas vacías: su alto va ESCRITO en el CSS** (`--w`): si no, en iPhone el título salía arriba y luego bajaba cuando llegaba el dibujo. Al pasar de lado, la copia del encabezado también guarda su `visibility` y la página se cuida en su lugar (`duEmpujaIos`, `cuida`).
  - **Parpadeo de lo de atrás al entrar**: las copias de iPhone (`duLamina`) llevan sus fotos `decoding="sync"` y sin `lazy` (`duLamFotos`), y la barra se va junto con la pantalla (`du-nb`). No lo quites.
- **LO ÚLTIMO (30 dic, tercera vuelta; manda sobre todo lo demás de este archivo)**:
  - **La CASITA (primera) es la Tienda digital y ahí ABRE la app** (`vpInicia()` = `menu`; Atrás regresa ahí). Arriba: perfil | buscar | campana (`duArribaTi`); con la tienda activa, debajo va su nombre con compartir, configuración y + (`.du-tt-b`). **La TIENDITA (segunda) son los diseños** (vista `inicio`), con el título "Diseños" y Para ti | Guardado.
  - **TODAS las secciones entran subiendo desde abajo, igual al video que mandó** (`duEntraSec`; `duSube` es otra: endereza la página en iPhone. Se llamaban igual y la animación se repetía al deslizar): la sección COMPLETA y pareja, 26px, 500 ms, `cubic-bezier(.22,1,.36,1)`; solo en pantallas vacías van uno tras otro (45 ms). Se probó pieza por pieza y la quitó. Las que entran de lado (`duEmpuja`) y los menús de muestra NO la llevan.
  - **Cuarta vuelta (30 dic, manda)**: son **13 diseños** (31 dic: quitó también Swipe y Videos, no los regreses); quitó Tianguis y Rótulo y pidió uno NORMAL: **28 Clásico** (blanco: buscador, banner debajo, tarjetas con la foto a la derecha y carrito abajo a la derecha). Secciones por tipo de NEGOCIO (`DU_TIPOS`), nunca giros revueltos (pizza con donas). Con 1 o 2 diseños van ACOSTADOS (`gu`, `gd`), miden lo suyo y se baja UNA por jalón (nunca de dos en dos); la que se va sube haciéndose chiquita (`duChica`, `animation-timeline`: lo hace el navegador, no lo hagas con JavaScript). En iPhone, al llegar se queda clavada (`du.va.ya` / `pin`): ni se pasa ni regresa.
  - **Nada difuminado arriba al deslizar, en NINGUNA sección**: blanco liso. La foto de perfil sale en el círculo de arriba (`duMiFoto`). Por la barra las secciones SIEMPRE abren arriba; `du.ys` solo sirve para un regreso.
  - **El encabezado mide LO MISMO en todas las secciones** (64.8px + la hora, `box-sizing:border-box`): con el buscador de la tienda medía 2px más y al entrar las letras brincaban. No pongas ahí nada que lo haga crecer. `duFrena` solo si la página va en vuelo.
  - **Guardado**: portadas de 7 x 10 (`v`), nunca con forma de celular (se veían estiradas); si son impares, el primero acostado. **Diseños por la barra abre SIEMPRE en Para ti, en Sencillos** (`du.pag` solo se conserva al regresar con "<" o al recargar).
  - **Carga con datos o mal internet** (30 dic): si un archivo no baja, la app lo reintenta sola (`du-carga-pre`: 8 veces, aviso y botón "Intentar otra vez"); antes UN archivo fallido la dejaba en blanco para siempre. sw.js guarda la página SOLO con todo su código completo, insiste cada descarga y también guarda `duet/`; el inicio de sesión ya va guardando la app mientras escriben. Prueba con red lenta y cortes antes de tocar esto (la app comprimida con su sw.js y user-agent de celular en el navegador completo).
  - **Recargar se queda en la misma sección** y altura (`duVistaGuarda` / `duVistaPon`, sessionStorage; una sección nueva con datos propios en `du.` agrega su clave a `DU_VK`). Cerrar la pestaña, iniciar sesión o "Actualizar la app" abren en su tienda.
  - **Tocar en la barra la sección donde ya se está NO la vuelve a dibujar** (parpadeaban las imágenes): solo sube. Lo que se abre desde su tienda (dominio, cobros, plan) marca la casita, no las 3 rayitas (`pintarCelNav`).
  - Quedan **16 diseños**: quitó también Cartel de lucha (15) y Periódico (20). **Fotos e historias (Instagram) le gusta: va PRIMERO en Tipo redes sociales**; no lo quites.
  - **Pantalla completa de un diseño**: ninguna franja blanca; arriba y abajo toman el color del menú (`duDiTono`, `--techo`, `--piso`).
  - **Productos en tarjetas** blancas como Prepara tu tienda, foto de 60px y etiqueta Activo / Desactivado (ya no el puntito). El fondo de la tarjeta es `.du-pr::before` para que arrastrar mida bien.
- **LOS 18 MENÚS DE MUESTRA, LO ÚLTIMO (30 dic, segunda vuelta de correcciones; manda sobre los dos puntos de abajo)**: quitó también Parrilla, Kiosko, Heladería, Cubeta, Alitas, Arma tu bowl y Horno (no los regreses). Quedan 4 secciones: De barrio, Para cenar, Antojos y café, Tipo redes sociales.
  - **NINGÚN menú lleva animación de entrada ni nada que se mueva solo al deslizar** ("tiembla la pantalla"): se borraron `lle`, `llega`, `REV`, los zooms y giros sin fin y todos los `:active`. Lo tocado responde en el `click`. Prueba: deslizar con el dedo y ver que TODO se mueva parejo con el scroll.
  - **Al abrir un diseño NO hay portada antes**: la pantalla entra de lado con el cuadro en blanco y el menú APARECE suave ya completo (`.ya`, espera a que acabe `du-vt`); con mal internet, bolitas. En iPhone la copia de la animación (`duLamina`) NUNCA clona el `<iframe>` (cargaba el menú dos veces): `duSinMarco` / `duFotoMenu`.
  - Dirección con el **alfiler de ubicación** (`IX.yo`), ya no el monito. **La hora se pregunta SOLO en "Paso a recoger"**, nunca a domicilio.
  - Videos: corazón y Guardar se ven pero no hacen nada. Fresco: sin A domicilio / Paso a recoger arriba (solo en la bolsa). Cafetería: el tamaño elegido se llena de color, sin X.
- **LOS MENÚS DE MUESTRA, LO ÚLTIMO (30 dic, correcciones del usuario ya probándolos; manda sobre lo de abajo)**: eran 25 (quitó Arma tu burger y Vitrina; no los regreses). Motor nuevo `menus/m.js` + `menus/base.css`, un `dNN.html` por diseño, letras en `menus/l/` (no Google Fonts) y mapa en `menus/mapa.js` (Leaflet, no de otra página).
  - **NADA se vuelve a dibujar completo**: `pinta()` compara (`morf`) y solo cambia lo que cambió. Con `innerHTML` nuevo en cada toque parpadeaban las fotos y "temblaba". Cada pantalla es una capa (`CAPAS`, `ve` / `vuelve`): tocar varias veces el carrito NO crea varias. Solo se anima `transform` y `opacity`; nada de `drop-shadow`, `clip-path` ni `scrollIntoView` (ese movía de lado a toda la app).
  - Textos fijos: **"A domicilio" / "Paso a recoger"**, sin iconos y nunca "Para llevar"; solo los de pago llevan icono. Los datos de la tarjeta, efectivo o transferencia van HASTA EL FINAL (`V.pagar`), luego el ticket y "Enviar ticket" por WhatsApp. La dirección abre el mapa por encima (`V.mapa`).
  - **Link = a domicilio o recoger; QR de mesa (`?mesa=4`) = comer aquí**, sin preguntar servicio ni dirección.
  - Cada `dNN.html` tiene su carrito PROPIO; si cambias uno no uniformes los demás. Swipe: con el corazón ya queda en el pedido. Pizza rápida: entrega o recoger se elige ANTES del menú y ya no sale en el carrito.
  - **Pantalla completa** (`duDiPant`, `.du-di-b`, botón a la izquierda del corazón): ojo | lápiz, flechas para retroceder y avanzar, Prueba | Míos (productos), Link | QR y X. Se maneja con `window.MENU` (menus/m.js); lo editado va por diseño en `mesa_du_menus` (`{m01:{t,i,c}}`). Productos y nombre del negocio no se editan ahí. Nada `fixed`; el cuadro NO se vuelve a crear (`data-morph-keep`).
  - Siguen con "Próximamente": falta conectarlos con pedidos de verdad.
- **LOS 27 DISEÑOS DE MUESTRA YA ESTÁN EN INICIO (30 dic, lo último; manda sobre "en blanco" y sobre los nombres de sección de arriba y abajo)**: 6 secciones (`DU_TIPOS`: De barrio, De cadena, Para cenar, Frescos y café, Postres, Tipo redes sociales) y `DU_MUESTRAS`. Cada diseño es su propia página `menus/dNN.html` (menú, carrito y pago distintos; motor común `menus/m.js`, iconos de librería `menus/ic-*.js`: NUNCA dibujados a mano) y se ve dentro de `.du-di-v` en un iframe. Portadas en `menus/t/NN_{a,b,s,v,t}.webp` (ancha, panorámica, cuadrada, alta, de celular): salen de abrir `dNN.html#portada`; si cambia una, súbele el `?v=` en `duPortada`. Cuadros RECTOS y sin la pastilla del nombre. Siguen con "Próximamente": falta que el usuario corrija y diga cuáles se quedan, y entonces conectarlos con los productos y pedidos de verdad. Nada de nombres, logos ni fotos de marcas reales.
- **DISEÑOS DE MENÚ (30 dic; `vendo-web.js`, `vendo-web-negocio.js`, `vendo-web.css`)**: los dos primeros, **Salón** (elegante) y **Brasa** (hamburguesas), son de PRUEBA y van en la sección nueva "Restaurantes" (primera de Inicio). El acomodo se inspira en páginas de restaurantes que mandó de referencia, SIN sus marcas, fotos ni textos (no los copies). Un diseño nuevo = una entrada en `WB_PLANTILLAS` + sus estilos `.wb-<cl>`; todo mide en em (el em sale del ancho de su caja), así la misma sección sirve para el cliente, el editor y la miniatura. Los demás siguen en blanco.
  - **El botón dice "Elegir"; si ya es el elegido, "Modificar"** (nunca Activar). Pregunta SOLO lo que falta (`wbFalta`: productos, negocio, entrega, pagos, link; vista `wconfig`, como Configura tus cobros, interruptores NEGROS y la CLABE dentro de Transferencia). Diseñar es APARTADO propio, no un paso (`weditor`: color y las pantallas Menú, Carrito, Entrega y Pago); al tocar una se abre el editor (`wedita`), que ES la vista previa: los textos se escriben ahí mismo, las fotos se tocan, ojito / lápiz para ver o editar y flecha para deshacer (`wbDeshace`). Productos y nombre del negocio NO se editan ahí. Premium se pide solo en "Activar mi menú".
  - **Cada diseño lleva su canasta, carrito, entrega y pago** (`.wbx-<cl>`, mismo motor `dm*`; sus textos con `wbT`). En los diseños los productos van CUADRADOS, sin orillas redondas.
  - Pantalla del diseño: fotos con forma de celular completas a la vista, descripción abajo y "EatShop Panel" hasta abajo, chico y gris. Sin términos ahí (van junto a Activar). Arriba BLANCO LISO, sin difuminado, en estas pantallas.
  - **Configuración de la Tienda digital** (ruedita, celular) = subsección `wajustes`: arriba las mismas preguntas, abajo "Editar diseño". La vieja de celular se borró; PC sigue con la suya.
  - Lo editado va en `mdCfg().web` (lista permitida en `mdSaveCfg` + `wbLimpia`) y se publica solo lo del diseño en uso (`mdPublicSnapshot`). El cliente usa la tienda de siempre con las secciones alrededor (`wbCliente`).
  - En Prepara tu tienda ya NO sale el bloque WhatsApp / Entrega y ubicación / Activar mi tienda (lo quitó).
- **Pedidos recibidos en celular ya con el diseño nuevo** (30 dic): lista en Tienda digital, `pedhoy` y `pedweb` (subsecciones). `mdiOpen`, `mdiOpenToday` y `mdiSectionHTML` mandan ahí; PC sigue con `mdi*`.

## SHOP UI · 3 RAYITAS COMO SHOPIFY (26 dic 2026, lo pidió el usuario con captura; celular; lo último)
- **3 rayitas** (`renderMas`, `.du-mz`) = menú a pantalla completa como el de Shopify pero BLANCO: Inicio, Pedidos, Productos, Clientes, Descuentos (promociones), Finanzas (Stripe), Informes y estadísticas y
  **Negocio** (Tienda en línea, Información de negocio), todos cerrados al entrar y sin título "Canales de venta" (lo quitó). CON animación al entrar (`duMzEntra`: la lista sube, la ruedita entra desde la izquierda y la X desde la derecha, TODO al mismo tiempo y con el mismo desvanecido) y al desplegar (`duMzAbre`): la pidió. Sin Crecimiento, Contenido ni Mercados (los quitó). El renglón abre la sección y la flechita despliega. En lugar de la barra: ruedita (Cuenta) y X (sin Venta rápida, la quitó; sigue en el + de Tienda).
  Con esto **Clientes y Descuentos ya tienen acceso en celular** (por dentro con su acomodo de antes). **Cuenta lleva SOLO** Contraseña, Datos y privacidad e Idioma (Notificaciones la quitó; la campana de arriba sigue) (solo español); Ayuda (`openFeedback`) la quitó por mientras. Lo de adentro son vistas (`DU_SUBS`, `.du-sb`) como las de Shop: SIN tarjetas, renglones sueltos, barra abajo y entrada de lado. Las subsecciones nuevas van con ese diseño. "Eliminar cuenta" (`duBorraCuenta`) la borra EN EL MOMENTO con la función `vp-borrar-cuenta` de Supabase (código en `supabase/functions/`; lo autorizó el usuario): solo la de la sesión, cancela Premium antes y, si no puede, no borra nada. Promotores, administradores y negocios con comisiones de promotor se borran a mano. Avisos de confirmar: `duAlerta`; "Cerrar sesión" va suelto en medio y su aviso es un cuadro de vidrio como el de Shop (`.du-al`). Manda sobre `renderMas` de abajo.
- **Agregar / editar producto** (`duPf`, `.du-pf`, celular, capturas de Shopify): Estado del producto (Activo / Desactivado), Multimedia, nombre + descripción + precio, **Categoría** e Inventario (solo Disponibles; vacío = "Sin límite").
  SIN variantes, canales ni publicación (los quitó). La página ES el formulario (no `fixed`) y el de siempre va escondido en `.du-pf-viejo`, que es el que se guarda: tamaños, extras, combo, mayoreo y código se CONSERVAN. Hojas de vidrio desde abajo: `duHoja`. **Precio y Descripción** van en hojas altas blancas (`duHoja(titulo, html, guardar)`, `.du-hj.alta`, capturas de Shopify): la X se vuelve Cancelar | Guardar al cambiar algo; azul, Guardar oscuro y letra **Schibsted Grotesk** (la más parecida a la de Shopify, comparada con sus capturas; se usa en el producto y sus hojas) porque pidió que quede IDÉNTICO. Su iPhone mide 393: medida = captura / 1.878 (no 1.836). `visualViewport` ya descuenta la dirección y las flechitas de Safari (medido en su captura): NO sumes 100px. Hay cambios solo si algo quedó distinto (`duPfFirma`, `m.estado`): si se regresa a lo de antes se apaga Guardar y se sale sin preguntar. Arriba del producto NO hay degradado (lo quitó) ni aviso del 16% de IVA. **La zona de la hora se queda blanca** (no la pintes de gris: Safari la cambia de golpe y parpadea; lo oscuro empieza transparente arriba, `.du-hj-s`). **Sin temblor en iPhone**: la X y Guardar entran `absolute` y pasan a `fixed` hasta que se desliza (`.fija`), el producto va sin zoom (`#modal-layer` en 1), la hoja nunca persigue a Safari (`quieto` regresa la página), nada se enfoca mientras sube (`.du-foco`), Precio no se encoge con el teclado (dejaba una franja blanca), lo de adentro sigue por detrás; las dos se cierran jalando de la rayita gris / título (`arrastra`: directo al dedo, NUNCA con `transition`, en Safari vibra; cierra también el teclado; con algo escrito sin guardar solo baja un poco y NO se cierra); en el formulario, con el teclado (Nombre, Disponibles) la PÁGINA nunca se mueve: solo lo de adentro se desliza (`duPfTecla`) y la casilla se enfoca al llegar (`duPuente`; enfocar en movimiento hacía brincar el iPhone y dejaba la rayita en otro lado); Disponibles cambia con el número subiendo desde abajo (`duPfRueda`); en Precio jalar hacia abajo quita el teclado y todo regresa suave a donde empezó (`sinTecla`); en Descripción NO hay scroll ni se puede quitar el teclado (`m.fija`; solo la ✓ de Safari, que no se puede bloquear). Lo pidió y la letra se baja antes. El teclado OSCURO es el modo oscuro del iPhone: una página no lo puede cambiar (revisado en el código de WebKit). Precio: costo, "Cobrar impuesto" (`p.tax`; el IVA SIEMPRE va incluido, nunca cambia el total: `calcTaxLineas`) y precio unitario (`uprice`, SIN "Medida base", la quitó). Descripción con formato (`descHtml`, máx. 500 letras; se pinta SIEMPRE pasando por `vpRico`, que solo deja lo permitido; `description` guarda el texto solo). La barra sigue a la vista y pregunta antes de perder cambios.
- **Cerrar sesión y Eliminar cuenta** enseñan la pantalla blanca con bolitas mínimo 1.5 s (`duEspera`). También al ENTRAR y al SALIR de la pantalla Eliminar cuenta (`duBorraSale`), que es una página normal (`.du-bo-h`), no fija.
  Las hojas (`duHoja`) en iPhone van `absolute` dentro de lo oscuro: si algo fijo toca la orilla de abajo, aunque sea al ir subiendo, Safari la deja blanca. **La ruedita de Tienda digital sale SOLO con la tienda activa** (manda sobre lo de abajo).
- **Fluidez en lo que se desliza** (Cuenta, lo de adentro y el producto; lo pidió el usuario, usa ahorro de batería): encabezado `fixed`, SIN `backdrop-filter` ni `sticky`, solo degradado. `duMide` vuelve a medir al cambiar de sección. No cambies clases del body al deslizar.
- **Animaciones que SÍ van** (las pidió): menús del + y los 3 puntitos crecen desde su botón (`duMenuSale`), Venta rápida sube desde abajo, y agregar / editar producto entra y sale DE LADO como Cuenta, blanco y sin sombra (`duPfEntra`, `duPfBaja`; subiendo se veía gris atrás y no le gustó).
- **Los 4 pasos**: productos, **Información de tu tienda** (`openBusinessForm`: logo, nombre, giro, dirección), diseño, dominio.

## SHOP UI · INICIO COMO LA APP SHOP (26 dic 2026, lo pidió el usuario con captura; celular; lo último, manda sobre lo de abajo)
- **Inicio** (`renderInicio`): usuario (abre Perfil) | Buscar | campana; índice **Para ti | Guardado**; tarjetas de color por sección (`DU_TIPOS`, `duSeccion`) con SOLO el nombre
  (sin foto ni calificación), 2 diseños **del tamaño de una pantalla** (`duPant`, en blanco), corazón, y "Ver todo" (`duVer`). Colores: los de la captura y el video (`DU_COLOR`).
  Ya no hay saludo, ganancia ni "Tu diseño / Cambiar": el elegido dice "En uso". SOLO comida; los nombres de sección son de relleno.
- **Se desliza JUSTO como el video de Shop que mandó el usuario**: una sección a la vez (deslizamiento PROPIO del celular con `scroll-snap`, para que vaya fluido con ahorro de batería; nunca con touchmove de JavaScript; `duMide` pone `html.du-lento` y quita el vidrio en celulares lentos), tarjeta completa con sus 4 esquinas entre
  el encabezado y la barra; la siguiente SOLO se asoma detrás de la barra y se difumina a blanco; la que se va se desvanece bajo el encabezado de vidrio. En iPhone la que sigue y su
  difuminado llegan detrás de la dirección (`html.du-hondo`: la página mide `--hondo` más).
- **iPhone: la página se ve detrás de la dirección en TODAS las secciones** (capturas del usuario, como shop.com): `html.du-hondo` quita `vp-ios-scroll` (`vpIosSync`) y la página se desliza como documento normal.
  **Nada `fixed` / `sticky` puede tocar los últimos 10px de abajo** (ni transparente): Safari 26 taparía esa zona con un color liso. Por eso la barra flota con `bottom` y su alto exacto. Manda sobre "se desliza el BODY" de abajo.
- **Términos y Aviso de Privacidad** (`legal.html`, `vendo-legal.js`): claro como los de Shop, con X flotante y la barra blanca fija con SHOP UI en morado `#5433EB`; textos de MENÚS DIGITALES (ya no punto de venta), en todos los países.
  YA NO dice "antes llamado VendoPlus" (lo quitó el 29 dic). Si cambia lo que hace la app o los datos que pide, actualiza también estos textos y `ACT`. Manda sobre "VendoPlus Legal" de abajo.
- **Pantallas de carga COMPLETAS (abrir la app y Stripe) = blancas con las bolitas MORADAS** (`#duCarga`, `.du-bolas`); ya no moradas. Las bolitas de los botones siguen blancas sobre morado.
  Al iniciar sesión el acceso se aclara a blanco (`entrarYa`). Manda sobre `duet_color` / `--dc` de abajo (ya no existen).
- **Cuenta** (antes Perfil; `duCuentaHTML`, `duCuenta`) copia la de Shop (video del usuario): "<" y "Cuenta" en medio, tarjeta con la inicial y el correo, campana a la derecha (SIN "Paga más rápido", Guardados ni Mi tienda: los quitó), Historial de pedidos con la imagen que mandó el usuario (`pedido-caja.webp`: caja de comida y vaso blancos con morado; ya no la bolsa), una sola lista
  y abajo Términos y Aviso. **Entra completa desde la derecha y sale hacia la derecha** (`duEmpuja`, View Transitions; la barra no se mueve): es la ÚNICA sección con animación (y **Tus datos**, `duDatosHTML`, vista `datos`: se abre desde la tarjeta del correo; foto con lápiz, Nombre, Apellido, Correo, Teléfono y Cumpleaños; se guarda solo. El teléfono va en `u.telefono`, nunca en `u.phone`, que se publica como WhatsApp de la tienda). Arriba no hay franja: al bajar lo de atrás pasa difuminado bajo "Cuenta".
- **En iPhone (`du-hondo`) la entrada de Cuenta NO usa View Transitions** (`duEmpujaIos`, `duLamina`): esa foto no trae lo de detrás de la dirección y la parte de abajo aparecía hasta el final. Se mueven dos copias normales de la página, más altas que la pantalla.
  Lo oscuro de Sucursales en iPhone es parte de la página (`position:absolute`, más alto que la pantalla), nunca `fixed` a pantalla completa: si no, Safari pone blanca la zona de la dirección.
- **Términos dentro de la app** (`vendo-hoja.js`, enlaces `data-hoja="t|p"`): suben desde abajo y con la X se van hacia abajo; ya no abren otra pestaña en celular.
- **Inicio, detener con el dedo**: si va con vuelo y el dedo solo la detiene, sigue hacia donde iba (nunca se regresa sola). En iPhone, si la página se queda movida debajo de la hora, `duSubeYa` la regresa al soltar.
- **Deslizar en Inicio**: `du.va` solo corrige si la sección quedó AL REVÉS de como se jaló; mientras se mueve no se redibuja (`du.debe`). Corregir de más la regresaba o la mandaba a otra "de la nada".
- **Productos** (`duProductosHTML`, solo celular) parte de la de Shopify (captura del usuario): página BLANCA, (+) y 3 puntitos (Categorías, Escanear). Buscador y pastillas **Todos + sus categorías** FIJOS al bajar (`position:fixed`, nunca `sticky`: temblaban en iPhone);
  la lista va dividida por categoría. **Sin ordenar, filtrar ni pestañas de estado (los quitó)**: el estado (activo / borrador / `p.archived`) se cambia en el puntito de cada renglón. Menú chico: `duMenu`.
  Sin productos (`.du-pr-cero`): comida 3D (`primero.webp`), "Agrega tu primer producto" y 2 tarjetas con icono 3D: **Escanear con IA** (`escanear.webp`) y **Agregar manualmente** (`escribir.webp`). Celular NEGRO de pantalla blanca y tabla CAFÉ con hojas blancas, sin morado (lo pidió).
  Sin productos tampoco sale el (+) de arriba. Título, buscador y pastillas van sobre vidrio: los productos se ven pasar difuminados por debajo (`.du-pr-fijo::before`; `#view` ahí va con `will-change:auto`, si no el vidrio no difumina).
- **Entradas de lado (Cuenta, Tus datos, Notificaciones) con orilla RECTA**, sin esquina redonda (la quitó). **Sin usuarios en celular** (lo pidió): fuera "Cambiar de usuario" y lo de empleados en Premium; un empleado
  que ya existía ve "Salir", y las cuentas con empleados siguen pidiendo quién entra y su NIP (para que no entren como dueño). PC igual.
- **Notificaciones** (`duAvisosHTML`, vista `avisos`) = pantalla completa como la de Shop: "<", título en medio y "Aún no hay nada que ver", SIN botón. Entra y sale de lado como Cuenta. La ventanita `#vpNotifPop` queda solo en PC.
- **3 puntitos = SOLO guardar y compartir la sección** (`duPuntos`; link `?seccion=id`). Lo guardado va en `mesa_du_guardado` (de cada cuenta).
- **Barra** (`#vpCelNav`, cristal CLARO `#FDFDFD`, lo elegido `#F3F3F3`, medido en su captura; el usuario NO quiere grises cafés: ningún gris con menos azul que rojo): Inicio, Tienda, Productos, **3 rayitas** (`renderMas`: Estadísticas, Historial, Stripe, Perfil) y a la derecha, en su círculo, **Sucursales** (pin con tiendita).
- **Sucursales** (`duSucursales`, captura del usuario): ya no es sección. El pin abre un cuadro blanco que CRECE desde ese botón (abajo a la derecha) con lo de atrás oscurecido; de abajo hacia arriba: Sucursal 1 (y las demás), Agregar sucursal, Editar sucursal (la elegida).
  Se guardan en `mesa_sucursales`. **Cada una tiene su propio menú** (lo pidió el usuario): al agregarla se COPIA el de la principal (`duSucCopia`) y luego cambiarlo no afecta a las demás.
  La principal usa las claves de siempre; las otras `mesa_products__<id>`, `mesa_categories__<id>`, `mesa_inv_moves__<id>`. Solo Productos en celular lee la elegida (`duSucKey`); PC usa la principal.
  La elegida (`vp_suc_on`) es de cada celular.
  **UN SOLO LINK para todas y el CLIENTE ELIGE la sucursal al abrirlo** (lo decidió el usuario; no hagas un link por sucursal): `dmSucEntra` / `dmSucElige`, pastilla "Cambiar" (`.dm-suc`). Con una sola sucursal no se pregunta nada.
  Se publica el link de siempre (principal, con la lista `sucs`) y una fila por sucursal `<cfg.id>_<sucursal>` (`duSucFilas`); el pedido trae `menu_id` y de ahí sale `o.suc`. Todo lo que se hace con ese pedido (precios, existencias, cobro, cancelar)
  corre con el menú de SU sucursal (`duSucEn`, lista `envuelve`): si agregas una función que use productos de un pedido, agrégala ahí. Son comunes: horario, WhatsApp, promociones, formas de pago, costo de envío (se mide desde la principal) y ventas.
- **Tienda digital en celular** (`duTiendaHTML`, capturas de Shopify): sin activar enseña **4 pasos** (`duPasosHTML`: productos, diseño, nombre, dominio) con dibujo 3D y círculo; el del paso que sigue se llena y su barrita baja, desaparece y vuelve a bajar hasta completarse.
  Con los 4 listos salen WhatsApp, Entrega y "Activar mi tienda". Reemplaza la vista `pasos` ("Activa tu tienda", borrada). Activa y sin pedidos = `recibir.webp` y "Compartir mi tienda".
  **"Dominio" = el nombre de su link** (`mdCfg().id`, 4 a 30 letras, NUNCA con "_"); un .com propio no se puede todavía.
  **Botón + arriba: va DIRECTO a Crear pedido, sin menú** (27 dic, lo pidió el usuario; Venta rápida quedó sin acceso). Antes: **Venta rápida** (`duVentaAbre`, un monto → Cobrar) y **Crear pedido** (vista `sale` con diseño nuevo y el menú de la sucursal elegida). Manda sobre "SIN VENTA LIBRE EN CELULAR". Al cobrar regresa a Tienda digital.
- **Sin anuncios al entrar** (los quitó el usuario, celular y PC): se borró todo el bloque de `vendo-premium.js`. Las fotos `promo-*` siguen porque son las portadas de Premium. No los regreses.
- **YA NO HAY NEGRO** (lo pidió el usuario): todas las secciones van como Inicio: fondo BLANCO `#FFFFFF` y las tarjetas blancas con un filito (también detrás de la hora y abajo), nombre grande, botones blancos
  que flotan, listas en tarjetas blancas de 24px, y lo principal (`.du-cab`) en tarjeta vino (verde en "Activa tu tienda"). Se borraron `#duTela` y las curvas negras.
  **Letra Instrument Sans** (`Instrument`, la libre más parecida a la de Shop, medida contra las capturas; ya no Figtree) con los TAMAÑOS medidos en sus capturas (captura de 738px = 402 de ancho; se divide entre 1.836). Pantallas nuevas: mide igual. Y **morado `#5433EB` en lugar del azul** (botones, interruptores, gráfica, Premium, círculo al abrir un diseño). Las hojas de adentro van blancas.

## DUET UI · REDISEÑO DESDE CERO, POR PARTES (dic 2026, lo pidió el usuario; celular; lo último, manda sobre lo de abajo)
- El acceso nuevo (bienvenida, crear cuenta, iniciar sesión, pantalla blanca) YA se publicó (lo pidió el usuario). Falta rediseñar lo de adentro. La carga (bolitas) también va morada, ya no negra. **Solo comida** (ya no ropa ni belleza).
- **Bienvenida nueva en `duet/`** (`#hola`, copia de la app Shop): blanca, 9 comidas que giran despacio alrededor de la frase (`rondar`, solo transform),
  botón morado `#5433EB` "Empezar" y términos. Reemplaza el DUET negro del principio. "Empezar" → lo negro baja DESDE ARRIBA y entra el acceso de siempre (sin tocar).
  Solo sale sin sesión; si la sesión ya existe o regresa de Google con error, no sale.
- **La app se llama "Shop UI"** (antes Duet UI). Por dentro todo sigue con `duet` / `du-` y la carpeta `duet/`. Morado `#5433EB` en lugar del negro en todo el acceso.
- **SHOP UI de arriba (crear cuenta / iniciar sesión) = letra gruesa de App Store** (captura del usuario): la de Apple en iPhone, Inter 800 en Android (`Marca`, solo trae esas letras), sin separar las letras. En la pantalla blanca NO.
- **Orden**: bienvenida → el morado crece desde el botón "Empezar" (`#gota`), se recoge y queda su curva → **Iniciar sesión** (así lo pidió al final) → "Crear cuenta" → código → contraseña →
  **pantalla blanca de tarjetas** (`#fin`, `#carrete`, `rodar`: columnas que pasan como en una rueda) → "Continuar" → la app. Esa pantalla SOLO sale al crear cuenta;
  iniciar sesión, recuperar contraseña o un correo que ya existía entran directo (`entrarYa`). Con Google cuenta como nueva si se creó hace menos de 3 min.
- **Las tarjetas de `#carrete` van EN BLANCO**: se hicieron menús de muestra y el usuario pidió quitarlos; los manda él. No inventes menús.
- `sessionStorage duet_color` = color que se ve mientras carga la app (`--dc` en `#duCarga`), para que no brinque de morado o blanco a negro.
- **Las comidas son 3D REALISTAS** (el usuario rechazó fotos reales y 3D tipo emoji). Hechas en Blender: `marca/comida-3d/` (`pip install bpy`,
  `PX=720 MU=56 python uno.py taco`), en `duet/comida/`. Si hacen falta más, háganse igual, con la misma luz.

## DUET UI · SIN ANIMACIÓN EN SECCIONES, SUBSECCIONES NI "COMENZAR" (29 dic 2026, lo pidió el usuario; celular; manda sobre lo de abajo)
- Las secciones cambian de golpe (se borraron `duEntra`, `duBorde`, `duLado`); lo negro (`#duTela`) sigue siendo una sola pieza que solo cambia de lugar.
- Subsecciones y hojas abren y cierran sin animación: `vpSinEntrada()` (JS) y el final de vendo-duet.css. PC y la tienda del cliente siguen igual.
- "Comenzar" entra directo; las bolitas solo salen si la cuenta tarda más de 2.5 s (`html.du-directo`).
- Se quedan: círculo azul al abrir un diseño, ventas del Historial al cambiar de fecha, bolita de la barra y todo el acceso de `duet/`.

## DUET UI · SIN VENTA LIBRE EN CELULAR (29 dic 2026, lo pidió el usuario; lo último)
- Se quitó "Venta libre" de Tienda digital (`.du-libre`) y de la lupa: Nueva venta (POS) ya no tiene acceso en celular. PC sigue igual.
- **La ruedita de Tienda digital sale SIEMPRE**, también sin activar (`duBarra`); compartir solo con la tienda activa. Se activa desde Inicio, no desde la configuración.
- **Un diseño por dentro** (`duAbrir`): se abre con el círculo azul (`.du-tinte`) desde el cuadro tocado y lleva sus fotos corredizas en tarjetas blancas (`.du-tel`). No los quites.

## DUET UI · SE PROBARON APP STORE Y RAPPI Y SE REGRESÓ A LA VERSIÓN NEGRA (29 dic 2026, lo pidió el usuario; lo último)
- Manda el diseño NEGRO de abajo (negro arriba, hoja blanca, azul, barra negra). El estilo App Store (commit cebe7b3) y el de Rappi (el siguiente)
  se quitaron completos: no los regreses sin que los pida. Las versiones `?v=` de vendo-duet.js / .css siguen desde 17 / 15 (las anteriores ya se usaron).
- Al abrir la app la hoja blanca solo aparece en su lugar: lo negro ya no se recoge de abajo hacia arriba.

## DUET UI · YA NO SALE "DUET / UI/UX" AL VOLVER A LA APP (28 dic 2026, lo pidió el usuario; manda sobre lo de abajo)
- Se borró `#duNombre`, `du-vuelve` y `duSalida`: al salirse y volver, la app sigue tal cual donde iba. Al abrir de cero o recargar siguen las bolitas.
  La entrada de `duet/` (sin sesión) conserva su DUET negro.

## DUET UI · LOS DISEÑOS DE INICIO EN CUADROS COMO AIRBNB (28 dic 2026, lo pidió el usuario; celular; lo último, manda sobre lo de abajo)
- **Solo cambió la parte de los diseños** (`duLista`, `.du-lista`): cuadros SIN marco ni sombra, letra Figtree, un renglón por tipo que se desliza de lado, con
  título y flecha; la pastilla o la flecha enseñan solo ese tipo (2 por fila). Ya no hay baraja. Imágenes en blanco hasta que mande los suyos.
- **Lo demás se queda**: lo negro con saludo y ganancia, la lupa, el azul y la barra negra. Se hizo una versión completa estilo Airbnb (rosa, barra blanca,
  favoritos) y el usuario pidió quitarla toda: no la regreses sin que la pida.

## DUET UI · SIN CAJA EN CELULAR (28 dic 2026, lo pidió el usuario; lo último, manda sobre lo de abajo)
- En celular la caja no existe: `cajaApagada()` siempre da true (se vende sin abrir caja, sin avisos de corte) y se quitó "Caja y corte" de Perfil.
  En Estadísticas e Historial el origen "En caja" dice "En tu local". No se borró ningún corte guardado. **PC sigue con su caja.**

## DUET UI · ELEGIR DISEÑO → PASOS → TIENDA ACTIVA, VENTA LIBRE, LUPA Y PRODUCTOS (28 dic 2026, lo pidió el usuario; celular; lo último, manda sobre lo de abajo)
- **La Tienda digital ya NO se activa desde su sección**: en Inicio, un diseño → "Usar" (`duUsar`, se guarda en `mdCfg().du`) → sin activar abre
  **"Activa tu tienda"** (vista `pasos`, `renderPasos`): cuadros blancos Datos del restaurante / Productos / Activar, cada uno con su línea de
  2 puntitos (gris = falta, azul = listo). Activar sigue pidiendo Premium (portada). Los diseños siguen EN BLANCO: el cliente ve la tienda de siempre.
- **Con la tienda activa, Inicio enseña el diseño elegido y "Cambiar"** (`duCambia`; "Cancelar" regresa).
- **Tienda digital**: arriba de los pedidos, "Venta libre" (`.du-libre`) abre Nueva venta (diseño viejo); su "<" regresa a Tienda digital.
- **Lupa** otra vez en Inicio (`duBuscar`, solo secciones). **Barra de 6, en este orden (lo dio el usuario): Inicio, Tienda digital, Productos, Stripe, Estadísticas, Perfil** (`DU_ORDEN` va igual).
- **Historial**: al cambiar de fechas las ventas entran juntas de IZQUIERDA A DERECHA (300 ms, sin espera; primero 20 y las demás al bajar).
- **Periodo de ventas se quita jalándolo hacia abajo** (`duJala`).

## DUET UI · TIENDA DIGITAL BLANCA Y PERIODO DE VENTAS DESDE ABAJO (27 dic 2026, lo pidió el usuario; celular; lo último, manda sobre lo de abajo)
- **Todas las secciones llevan fondo BLANCO**, también Tienda digital (ya no el lila `#F1F0F5`); sus pedidos van en tarjetas con borde fino.
- **Historial**: al cambiar de fechas todas las ventas suben JUNTAS y rápido (360 ms, en `render` de vendo-duet.js), nunca una por una.
- **Periodo de ventas** (Historial y Estadísticas) = hoja que sube desde abajo y se guarda hacia abajo (`.vp-media.du-per`); PC igual que antes.

## DUET UI · HISTORIAL DENTRO DE ESTADÍSTICAS, BARRA DE 5 (27 dic 2026, lo pidió el usuario; celular; lo último, manda sobre lo de abajo)
- **Barra: Inicio, Stripe, Tienda digital, Estadísticas, Perfil.** Se quitaron Historial e Inventario. **Inventario no tiene entrada en celular**
  (sigue en PC); no se la regreses sin que lo pida.
- **Historial** va en Estadísticas: pastilla **Resumen | Historial** en lo negro (`duPestanas`, `.du-seg`; por dentro siguen siendo las vistas
  `stats` y `history`). Entre las dos lo negro no se mueve: se desliza la pastilla y lo de abajo entra de lado (`duEntra`).

## DUET UI · ARREGLOS DEL 26 DIC (lo último; celular; manda sobre lo de abajo)
- **Cambiar de sección: TODO entra de lado** (`duDeLado`, `DU_ORDEN`): hacia una de más a la derecha en la barra, desde la izquierda; de regreso, desde la derecha.
- **Lo negro de las secciones es UNA SOLA pieza** (`#duTela`, detrás de #view; `duTelaPon`): nunca se crea de nuevo, solo se mueve desde donde iba (`duBorde`).
  Si mide igual no se mueve. No regreses el fondo negro a `.du-cab`: en iPhone se veía gris al entrar a Tienda digital y Perfil. De blanco a lila pasa suave (`duTinta`).
- **Inicio (DUET / UI/UX) COMPLETAMENTE NEGRO, hasta la dirección de Safari, y luego blanco** (`html.negro` en duet/, `duPiso` + `du-sale` en la app).
  Se probó que lo negro bajara con curva sobre blanco y el usuario NO lo quiere.
- **Al salirse de la app y volver** sale "DUET / UI/UX" en negro (`#duNombre`, `html.du-vuelve`, `duSalida`); al recargar o abrir de cero van las bolitas.
- **Donde va la dirección de Safari** = color del fondo de la sección (`--du-f`, `#duAbajo`, 8px): blanco, o lila en Tienda digital.
- Al jalar la pantalla no se asoma la raya blanca (a `#duTela` le sobra negro arriba). Los 5 tipos de tienda caben completos, sin deslizar.
- **Lo negro de las secciones entra DE ARRIBA HACIA ABAJO** en una sola pieza (barra + `.du-cab`; en Inicio la hoja baja y lo destapa): `duEntra`.
  La curva del acceso (`.du-telon`) se borró de aquí: el usuario no la quiere en las secciones. Así tampoco sale la raya blanca entre el nombre y el dato.
- **Barra de abajo sin sombra ni desvanecido y con 7 iconos**: Inicio, Historial, Stripe, Tienda digital, **Inventario, Estadísticas**, Perfil (ancho `--cn`).
  Inventario y Estadísticas ya llevan el diseño de Duet (`DU_VISTAS`), sin "<"; se quitó el renglón Inventario de Perfil.
- **Robot / Asistente BORRADO en todos lados (celular y PC, lo pidió el usuario)**: vendo-mascota.js, vendo-cerebro.js, su anuncio y su renglón en
  Premium, Ajustes y términos. Las notas de abajo que hablen de la mascota ya no aplican. La función `vp-asistente` de Supabase no se tocó.
- **La bienvenida vieja no se dibuja entrando desde Duet** (`showAuth` con `__duEspera`); si falla, regresa a `duet/` con aviso. Con `du-carga` lo de atrás va escondido.
- **Stripe**: nunca se pone gris; al tocar actualizar salen las bolitas (`stFin.giro`).
- **Acceso en iPhone** (27 dic, el usuario pidió regresar la animación de antes): sube AL INSTANTE al tocar correo o contraseña y ya no se mueve entre ellas.
  Solo el primer toque con las casillas vacías de iniciar sesión (`puedeCara`: ahí sale Face ID) espera a que el teclado lleve 250 ms abierto y quieto.
  Al autorrellenar se esperan 140 ms antes de bajar; el cuadro gris sobre el correo era la SELECCIÓN del iPhone (`html.relleno`).

## DUET UI · FLUIDEZ, SIN LOGO VIEJO, STRIPE COMO SECCIÓN (26 dic 2026, lo último; celular; manda sobre lo de abajo)
- **Todo se anima con el navegador** (`el.animate` / CSS, SOLO `transform` y `opacity`), nunca cuadro por cuadro con JavaScript, ni `clip-path`: así va
  fluido con ahorro de energía (iPhone baja a 30 cuadros) y en Android de gama baja. Lo negro del acceso son dos piezas (`#mantoA/#mantoB`, `mover`).
- **Al entrar a cada sección** (`duEntra`, vendo-duet.js): lo negro baja con su curva y se recoge (`.du-telon`), el nombre llega de la izquierda y lo de abajo sube.
- **Sin logo de VendoPlus ni diseño viejo al abrir**: `html.du-carga` + `#duCarga` (negro con bolitas) tapa todo hasta que la pantalla está lista
  (`duCargaFin`; `window.__duEspera` mientras entra desde Duet). En los links de clientes no sale.
- **Tarjetas: IZQUIERDA = siguiente, DERECHA = anterior.** Inicio **sin lupa ni "+"** (Nueva venta ya no tiene botón en celular).
- **Historial, Stripe, Tienda digital y Perfil sin "<"**; Inventario sí y regresa a Perfil. Tiendita de la barra en contorno; la casa llena.
- **Stripe enlazado es una sección** (`#stfPage.du-stf` dentro de #view, `duStripe`): abre al instante y salen las bolitas (`duBolas`) mientras llega el dinero.
- **Face ID**: en iPhone la pantalla del acceso NO se mueve hasta que el teclado abre de verdad (`yaViene` = 0 en iPhone; `parte` = tamaño ya aprendido).

## DUET UI · INICIO Y BARRA NUEVA (25 dic 2026, solo celular; manda sobre "BARRA DE ABAJO" y "regresar a Nueva venta" de abajo)
- **Copia TAL CUAL las capturas del usuario; no le inventes nada** (textos, botones, secciones). Se hicieron 10 menús digitales con dibujos y
  pidió quitarlos: **los diseños los manda él**. Mientras: imágenes EN BLANCO, nombre / descripción de relleno (`DU_DISENOS`) y "Usar" solo avisa.
- **Inicio** (`currentView 'inicio'`, `vendo-duet.js` + `vendo-duet.css`, clases `.du-*`) es la pantalla principal en celular (`vpCasa()`; en PC / tablet
  sigue siendo Nueva venta, y ahí nada cambió). Negro arriba: "Hola, buenos días / tardes / noches", y "Ganancia de hoy" (`computeProfit`). Hoja blanca: tipos de tienda y la baraja.
  No se desliza la página: todo cabe. Deslizar a la **IZQUIERDA = siguiente**, a la DERECHA = anterior (`duPinta`, `duSuelta`).
- **Botón azul** → `duAbrir` (un círculo azul crece desde el botón): nombre, Usar, descripción, fotos corredizas, términos cortos y marca DUET UI/UX.
- **Barra** (`#vpCelNav`): pastilla negra, solo iconos, bolita blanca que se desliza: casa, historial (2 flechitas), Stripe, tiendita, perfil.
  Deslizar y Atrás regresan a Inicio. Se apaga con `window.VP_DUET_APP = false`.
- Detrás de la hora: negro en Inicio (`html.du-ini`, `#duOrilla`), blanco en lo demás.

## DUET UI · SOLO 4 SECCIONES CON EL DISEÑO NUEVO (26 dic 2026, lo pidió el usuario; celular; manda sobre lo de abajo)
- Diseño nuevo **SOLO** en Inicio, **Historial, Stripe, Tienda digital y Perfil** (con las hojas que se abren desde ellas): `DU_VISTAS` en
  `vendo-duet.js` pone `html.du-app`; estilos en `vendo-duet.css`. Encabezado negro, hoja blanca de esquinas redondas, Jakarta,
  azul `#4695FE`, pastillas `#F1F0F5`. Perfil y Tienda digital llevan su dato en lo negro (`.du-cab`).
- **Inventario** (diseño viejo) sí tiene entrada en celular: renglón en Perfil → Mi negocio (`openInventario`), mientras el usuario manda su diseño.
- **Las demás (Caja, Clientes, Graficas, Promociones, Empleados) NO se rediseñan y NO tienen acceso en celular** hasta que el usuario
  diga cómo van . **Nueva venta sigue con su diseño viejo** y sin botón en celular. No hagas pantallas nuevas. PC no se toca.
- **Tienda digital no va toda blanca**: arriba negro con cuántos pedidos hay por cobrar, abajo fondo lila `#F1F0F5` y pedidos en tarjetas blancas;
  compartir y la ruedita van arriba en lo negro (`duBarra`). **Sin campanita ni usuario arriba** en celular.

## DUET UI = APP NUEVA, SOLO CELULAR (25 dic 2026, lo pidió el usuario)
- Vive en `duet/` (index.html, duet.css, duet.js), aparte de VendoPlus. Será para **tiendas digitales / menús digitales** (comida, ropa…),
  reusando funciones de VendoPlus con otro diseño. **Las reglas de diseño de abajo (minimalista, verde…) NO aplican en `duet/`.** Nada de PC ni tablet.
- Orden del acceso: negro con "DUET" / "UI/UX" (sube de abajo, se va a la DERECHA) → el negro sube y queda la curva → todo entra desde la
  IZQUIERDA → al entrar, bolitas (`bolitas`, mín. ~1 s) → el negro cubre todo y se va hacia ABAJO (`cubrir`, `bajarNegro`) → pantalla `#fin`
  (blanco difuminado donde irá la foto; Playfair cursiva; botón azul `#4695FE`). Letra: Plus Jakarta Sans.
- **Es el inicio de sesión de VendoPlus en CELULAR** (25 dic, lo pidió el usuario): sin sesión, `/` manda a `duet/` (`vp-duet-pre`, `vpDuetToca`,
  `vpIrADuet` en `showAuth('welcome')`); "Comenzar" regresa a `/` con `sessionStorage duet_entrar` y `vpEntrarDesdeDuet` hace `afterLogin`. **Cuenta nueva entra directo, SIN
  "Completa tus datos"** (lo quitó el usuario): `vpEstrenarCuenta` toma el nombre de Google / Facebook o del correo; el negocio se pone en Perfil. Si no se
  pudo leer la nube NO se estrena cuenta vacía (`duet-sin-red`, regresa a Duet y avisa). Se apaga con `window.VP_DUET = false`. NO: PC / tablet, app de Android, sin internet, buscadores, links con #.
- **Las pantallas de Duet NUNCA se deslizan ni se recargan jalando** (body fijo, `touchmove` cancelado siempre): `ajustar()` achica parejo (`--k`) la
  pantalla que no quepa. Barras del navegador con `barras(arriba, abajo)` (`--a`, `--b`, `#orillaA/B`): **abajo BLANCO en el acceso, nunca negro**.
- **Teclado abierto**: `camara()` mueve `#app` SUAVE para que se vean la casilla y el botón (usa `visualViewport`); al cerrarlo regresa a su lugar.
  Al tocar una casilla primero se acomoda y luego se da el foco (`touchend`), si no el iPhone la mueve de golpe y se iba subiendo. Al pasar de
  correo a contraseña NO se mueve ni tiembla (`fijo`; lo que empuja Safari se quita al instante con `translate`, `enderezar`). Lo negro se
  recoge y regresa con animación junto con la pantalla (`recoger`, `FORMA.tecla`, .56 s).
  La rayita de escribir se esconde mientras se mueve (`html.mueve`). Detrás de la zona de la hora todo va negro (`#orillaA`, fondo de `html`): sin raya blanca.
  **Face ID** esconde el teclado un momento con la casilla activa: `camara()` espera quieta hasta 2.5 s (`seFue`). El usuario ya aprobó cómo se mueve todo: no lo cambies. `FLOTA` = lo que tapan la dirección y las flechitas de Safari 26 (100px).
  **En iPhone sube POQUITO: solo lo justo para ver las casillas, no el botón** (con el botón "se iba muy arriba"). Arriba siempre NEGRO (sombra de `#app`).
  Fondo de `html`/`body` BLANCO fijo desde que abre: si empieza negro, Safari deja negra la zona de abajo. `duet/?prueba` = medidas en pantalla (quitar al terminar).
- Cuentas: el MISMO Supabase y la MISMA sesión que VendoPlus (`LLAVE_SES`). Correo → código → contraseña (`vendo_pw`). Si el correo
  ya tenía cuenta entra a la misma. Google y Facebook (sin Apple) se prenden en Supabase; mientras, avisan que no están activados.
- `sw.js` ignora `/duet/`. Al cambiar duet.js / duet.css súbeles `?v=` en `duet/index.html`.

## PERFIL SIN TEMBLOR AL TOCAR (21 dic 2026, lo pidió el usuario)
- Con el dedo (`@media (hover:none)`), `.acc-row`, `.sale-row`, `.prod-row` y `.btn` se achican SUAVE (.16 s) y con 60 ms de espera
  al presionar, y regresan en .24 s. Antes saltaban de golpe y al deslizar el `:active` se prendía y apagaba (temblaban).

## SUBSECCIONES DE PERFIL IGUALES Y SIN "GUARDAR" (21 dic 2026, lo pidió el usuario; manda sobre "Guardar en lugar de Listo")
- Cobro e IVA, Caja y corte, Impresión, Seguridad, Notificaciones, Lector y Asistente se guardan SOLOS al moverlos: **sin botón abajo**
  (se quitó `ajGuardarHTML`), se sale con el "<". Solo **Información de mi negocio** lleva "Guardar" verde en medio.
- `vpHbar` también arma el encabezado con "<" en las hojas que solo traían `h3.sheet-title` (Seguridad, Asistente…): todas iguales.
  En celular el "Listo" del Asistente se esconde (`#vpAjustesOk`).
- **Horario en celular = hoja / subsección** (`hrsCelAbrir`, `#hrsCelBody`, `hrsCelHTML`): "<" y título en medio, interruptor
  "Usar horario" (`.hrs-sw`, se hunde y se desliza; `hrsCelSwTap` espera 230 ms) y **se guarda solo** cada cambio
  (`hrsAutoGuardar` en `hrsToggleDay` / `hrsSetTime`, si queda al menos un día abierto). Prenderlo guarda el horario de siempre;
  apagarlo lo quita. PC sigue con la sección Horario y su "Guardar horario".

## CORTES SIN ICONOS, MI NEGOCIO NUEVO, HORARIO A PERFIL, MARCO EN FOTOS, SUBSECCIONES SIN GRIS (21 dic 2026, lo pidió el usuario)
- **Historial de cortes** (`cutsTabHTML`): renglones SIN el iconito (palomita / + / alerta).
- **Información de mi negocio** (`openBusinessForm`, PC y celular): arriba el LOGO en círculo (`.biz-logo`, se toca; "Subir logo /
  Cambiar logo" y "Quitar" en texto), Nombre, **Giro solo de comida** (`GIROS` con `food:true`; se agregaron Pizzería, Hamburguesas,
  Mariscos, Sushi, Fonda, Antojitos, Postres, Food truck; si ya tenía uno que no es de comida, ese sigue saliendo), Dirección (viene
  del registro, `business.address`) y **solo "Guardar" verde en medio** (`.biz-guardar`), sin Cancelar. Ya no se borra `business.phone` al guardar.
- **Horario**: abierto desde Perfil (`window.__hrsDesde = 'account'`), el "<" (`vpRegresar`) y "Guardar horario" regresan a Perfil.
  Sin horario en celular sale `.hrs-off` (reloj en círculo gris, "Sin horario" y explicación).
- Fotos de productos: se probó un marco delgado y **el usuario pidió quitarlo** (sin contorno).
- **Subsecciones (celular)**: la hoja va SÓLIDA y solo sube (`vpFsSube`); lo de ADENTRO se desvanece. Nunca opacidad en la hoja.
- Prueba sin contornos: las casillas `.pm-combo-chk` sin marcar llevan contorno por dentro (sin borde no se veían).

## AL BUSCAR LA PANTALLA SOLO SE DESLIZA SI HACE FALTA (21 dic 2026, lo pidió el usuario)
- `<script id="vp-busca-quieto">` (antes de `vp-sin-contornos`): mientras un buscador (`.search-box`, `.sale-search`,
  `.prm-pick-search`, `.cgs-bar`, `type=search`) tiene el foco o algo escrito, si los resultados de `#view` caben arriba
  del teclado (`visualViewport`) el `touchmove` se cancela: no se desliza a lo vacío (iPhone con teclado). Si no caben, se
  desliza normal; las listas que se deslizan por dentro tampoco se tocan. **Con el buscador activo y vacío la pantalla NUNCA se
  mueve** (`vacio()`, lo pidió el usuario). El escucha no pasivo SOLO existe mientras se busca.

## PRUEBA: SIN CONTORNOS Y LETRA GRIS → NEGRA (21 dic 2026, lo pidió el usuario: "lo veo y si está bien lo dejas así")
- TODO está en DOS bloques al final del body, justo antes de `vp-arranque-fin`: `<script id="vp-sin-contornos">` recorre las
  hojas de estilo antes de dibujar: borde gris en los 4 lados (o `var(--border/--line/--vp-line/--c-silver…)`) → `border-color:
  transparent`; letra gris (`var(--ink-soft/--ink-faint…)`, #6B7280, #9CA3AF…) → `#111827`. Se quedan los bordes de color
  (verde/azul/rojo), los divisores de un solo lado, placeholders y deshabilitados; se salta Tienda digital del cliente,
  gráficas, robot y Leaflet. `<style id="vp-sin-contornos-css">`: casillas de formularios con fondo gris `#F3F4F6`;
  buscadores, escanear / venta libre (`.tool-btn`), `.btn.white/.ghost`, el usuario de arriba y los iconos de Secciones (`.vp-app-ico`) SIN fondo (transparentes, lo pidió el usuario). PC y celular.
- **Si el usuario NO lo quiere: borrar esos dos bloques y ya.** Si lo aprueba, conviene pasarlo a las reglas originales.

## RENGLONES SIN GRIS AL TOCARLOS (21 dic 2026, lo pidió el usuario)
- `.acc-row` (Perfil, Ajustes, listas de hojas) ya NO se pone gris al tocar ni al pasar el mouse: se borraron
  `.acc-row:active{background}` y `.acc-row:hover{background}`, y va sin tap-highlight ni contorno de foco con el dedo.

## CELULAR: PERFIL / CONFIGURACIÓN ORDENADA (21 dic 2026, lo pidió el usuario; PC igual)
- `ajFilas` en celular: **sin Lector de códigos ni Notificaciones** y en este orden: Membresía · Mi negocio (Información,
  Horario) · Ventas y cobro (Cobro e IVA, Caja y corte, Impresión de tickets) · Cuenta (Seguridad + Asistente, que mete
  vendo-mascota.js antes de Sesión) · Sesión. Las funciones `openScannerSettings` / `openNotifications` siguen (PC las usa).

## EMPLEADO: TODA SU INFORMACIÓN (21 dic 2026, lo pidió el usuario)
- `emfDetalle` (celular) debajo de foto, nombre y cargo lleva `emdInfoHTML(u)`: renglones finos `.emd-fila` (NIP, Permisos
  N de 10 o "Todos", Estado trabajando / fuera de turno, Último turno, Turnos, Ha vendido, Desde). Sin cajas ni iconos.

## EMPLEADOS DE LADO + TURNOS DENTRO + SECCIONES SIN MOVER LOS ICONOS (21 dic 2026, lo pidió el usuario)
- Dentro de un empleado (detalle → Editar → Permisos, y Turnos) lo de adentro entra **DE LADO** como Seleccionar /
  Confirmar productos (`emfDir`: 1 adelante, -1 regresar; `emfEntrada`). Desde la lista sigue entrando de abajo.
- **"Mis turnos" / "Turnos" (celular) ya no es otra hoja** (salía abajo y luego subía): `emfTurnos` lo pinta en la
  misma pantalla (`#nuFull`), renglones `.emt-row` (fecha, horas, total y ventas); sin turnos sale el grillo.
- **Secciones solo aparece** (220 ms de opacidad): los cuadros e iconos ya NO suben (el usuario veía "los iconos se mueven").

## NUEVA VENTA: ESCANEAR Y VENTA LIBRE NO SE QUEDAN VERDES (21 dic 2026, lo pidió el usuario)
- En celular el toque dejaba pegado el `:hover` verde de `.tool-btn` (regla de `vp-cel-original`) al regresar del
  escáner o de Venta libre. Se borró esa regla y `.tool-btn` va sin tap-highlight ni contorno de foco con el dedo.

## HISTORIAL: PERIODOS, EMPIEZA EN "HOY" Y GRILLO (21 dic 2026, lo pidió el usuario)
- El botón de fechas del Historial (`openHistoryPeriod`) solo ofrece **Hoy, Ayer, Esta semana, Este mes, Este año,
  Siempre y Otras fechas** (`openPeriodSheet` acepta `only`). "Todas las fechas" se llama **"Siempre"** (también en
  `HISTORY_PERIODS`). Estadísticas no cambió (sigue con Semana pasada y Mes pasado).
- **Historial SIEMPRE empieza en "Hoy"** al entrar (`goTo` lo pone si vienes de otra sección; `historyFilters` y
  `clearHistoryFilters` también arrancan en 'today').
- **Sin ventas en el periodo** = dibujo de un **grillo** (`ILLUSTRATIONS.cricket`, ya no la lupa), "Sin ventas hoy /
  ayer / esta semana / este mes / este año" y el botón **"Ver todas las fechas"**. Al BUSCAR sin resultados sigue la lupa.
- **"Periodo de ventas" sin verde** (`.period-list`): el elegido no lleva fondo; solo la etiqueta "Elegido" en gris.
  Aplica en Historial y Estadísticas (comparten la hoja).

## FIADO SIN CLIENTE REGRESA AL MÉTODO DE ANTES (21 dic 2026, lo pidió el usuario)
- Al tocar Fiado sin cliente se abre "Elegir cliente"; si regresan sin elegir, el cobro vuelve SOLO al método que
  estaba antes (`checkout.prevPm`, se revisa al pintar Cobrar) y ya NO sale el aviso rojo "Elige a quién le fías"
  (se borró). Quitar el cliente estando en Fiado también regresa al de antes. PC y celular.

## EMPLEADOS CON ENTRADA + CARRITO SIN SOMBRA + "EN ESPERA" PRESIONADO (21 dic 2026, lo pidió el usuario)
- Al tocar un empleado, "Agregar usuario" y "Editar" (`emfEntrada`): el fondo blanco de una vez (sin la transición de
  opacidad de `.cmf`, que dejaba ver lo de atrás) y lo de adentro (título, cuerpo y botón) aparece y sube con `--vp-in-*`.
- **Carrito sin la sombra encima de los botones** (`.cart-foot` sin `box-shadow`, también se borró la de `vp-cel-original`).
- **"En espera" del carrito se deja presionado** (0.9 s, barrita gris) antes de abrir "Poner en espera". Botón genérico
  `vpHold(b, e, accion)` / `vpHoldTap(b, msg)`; `emfHold` lo usa también.

## CELULAR: COBRAR, TIPO DE SERVICIO COMO OPCIONES AVANZADAS + LO ELEGIDO CRECE (21 dic 2026, lo pidió el usuario)
- **Tipo de servicio** (`toggleSvcTypes`) se abre como "Opciones avanzadas" del producto: lo de adentro aparece bajando
  8px (260 ms, `cubic-bezier(.33,1,.68,1)`) y la hoja se desliza SUAVE (`scrollTo smooth`) hasta dejarlo a la vista.
  Ya no crece de alto ni sigue el scroll cuadro por cuadro. Al cerrar sigue sin animación.
- Celular: **Método de pago y Tipo de servicio del mismo tamaño y en el mismo acomodo** (2 por fila, mismas orillas;
  `.svc-body` sin relleno a los lados). **Lo elegido va COMO SIEMPRE: contorno verde con fondo verde
  clarito** (se probó que creciera, que se remarcara en gris oscuro y que solo el icono y el nombre fueran verdes; el
  usuario pidió regresar al verde con fondito).
- **Tarjeta y Transferencia: su casilla (autorización / referencia, y NFC) va ARRIBA**, donde va "Efectivo recibido"
  (`cashFirst`). Fiado y varios métodos siguen abajo. **Sin "Si lo dejas vacío, se cobra el monto exacto"** (`cashHintText` da '').
- La casilla "Referencia o nombre / Mesa / Dirección" SÍ lleva ejemplo (`tableFieldEjemplo`, lo pidió el usuario;
  es la excepción a "sin ejemplos").

## CELULAR: EMPLEADOS (21 dic 2026, lo pidió el usuario; PC igual)
- La sección `usuarios` se llama **"Empleados"** (botón de Secciones y `VP_TOPNAMES`, también en PC).
- Celular (`emxHTML`): sin el texto "funciona con un solo usuario", renglones con la foto o el monito en CÍRCULO (`.emx-av`)
  y **"Agregar usuario" pegado abajo** (pastilla de 999px, no a lo ancho). `.emx-pie` es `fixed` con la MISMA cuenta que
  `#vpCelNav` (`64px + env(safe-area-inset-bottom) + 14px`): con `sticky` en iPhone quedaba DEBAJO de la barra (captura del
  usuario). `vpEntrada` la anima junto con #view como "Ver carrito" (`.cartbar-inner, .emx-add`).
- **Nuevo / Editar usuario** (`emfPintar`, `#nuFull.emf-full`, fondo blanco sin cajas grises): foto en círculo (se toca
  para elegirla, `nuDraft.foto`), Nombre, Cargo, **NIP en una fila** (dos casillas), Permisos (renglón → `nuAbrirPermisos`)
  y abajo **"Crear usuario" / "Modificar" que se deja presionado** (`emfHold`, 0.9 s, misma barrita que Cerrar caja).
  Sin Cancelar (está el "<"). Editar: NIP vacío = no se cambia; "Eliminar usuario" en rojo, chico. Cabe sin deslizar
  (probado 360×640, 375×667, 390×844; en ≤760px de alto se compacta).
- **Al tocar un empleado** (`emfDetalle`): foto grande, nombre y cargo; arriba a la derecha **"Mis turnos" / "Turnos"**
  (`nuFullPaint` acepta `right`) y abajo **Editar** (`emfEditar`). `emfGuardarEdicion` guarda y enseña lo que cambió.

## CELULAR: DETALLE DE VENTA CON ICONOS ARRIBA (20 dic 2026, lo pidió el usuario)
- `openSaleDetail` en celular (≤699px) arma su propia hoja (`tk-fija`): arriba "<", el título en medio y a la derecha
  SOLO los iconos **Imprimir** (`printTicket`) y **Compartir** (`sendTicketWhatsApp`: menú de compartir con la imagen del
  ticket) (`.tk-ic`: círculos grises de 44px SEPARADOS 14px, para que se puedan tocar bien); en medio el ticket (se desliza solo él) y abajo PEGADOS **Cancelar venta | Devolución en una fila**
  (`.tk-pie-cel .tk-fila`; si solo hay uno va a lo ancho). Arriba de la fila, si aplican: Ver la venta original, Registrar
  abono, Eliminar del historial. Ya no hay Imprimir / WhatsApp / Cerrar abajo. PC igual.

## SIN "APARECER DE LA NADA": BARRA DE ABAJO Y "VER CARRITO" (20 dic 2026, lo pidió el usuario)
- **"Ver carrito" al entrar a Nueva venta**: es `fixed` DENTRO de #view; si #view sube con `transform` la barra se
  acomoda respecto a #view (queda fuera de la pantalla) y salía de golpe. Ahora, cuando hay barra, `vpEntrada(#view)`
  anima #view SOLO con opacidad y la barra (`.cartbar-inner`) aparece y sube AL MISMO TIEMPO con los tokens `--vp-in-*`.
  Se probó esperar a que terminara #view y el usuario la sintió lenta. **Se probó animar cada hijo de #view por
  separado (propiedad `translate`) y en celular TODAS las secciones temblaban** (una capa por pieza): no lo regreses.
- **Secciones (`vpAppsToggle`) entra como las secciones**: la pantalla aparece y `.vp-apps-mid` sube TODO JUNTO con los
  tokens `--vp-in-*`. Antes cada cuadro crecía (scale .92) uno tras otro y el usuario la sentía tosca.
- **Barra de abajo del celular** (`#vpCelNav`) al cerrar una hoja a pantalla completa (cobrar, producto, venta realizada…):
  `navEntra` (script vp-dock, MutationObserver en `#modal-layer`, `#modal-ghost` y la clase del body) la hace aparecer y
  subir 18px con los tokens `--vp-in-*` cuando pasa de escondida a visible.

## CELULAR SOLO VERTICAL (20 dic 2026, lo pidió el usuario)
- El navegador no deja bloquear el giro (el manifest ya dice `portrait`, pero solo cuenta en la app instalada; también se
  intenta `screen.orientation.lock('portrait')`). Por eso un celular ACOSTADO ve `#vpGira` ("Gira tu celular", primer hijo
  del `<body>`, estilos `vp-gira-css` al final del `<head>`) encima de todo y sin poder tocar lo de atrás.
  Solo con `(orientation:landscape) and (max-height:500px) and (pointer:coarse)`: tablets y PC no lo ven.
  `vp-cargando` lo deja ver (`:not(#vpGira)`).

## AVISOS SIN ICONO + PROMOCIÓN NUEVA EN CELULAR + COBRAR CON BOTONES ABAJO (20 dic 2026, lo pidió el usuario)
- **Avisos (`toast`) SIN icono** en toda la app (se ignora `opts.icon`; se borró el CSS `.toast-icon`).
  **La campana de notificaciones tampoco** (`notifHTML` del script vp-dock: renglones `.vp-nt` y "Todo al día" sin
  `.vp-nt-ico`, que se borró; solo queda la flechita).
- **Cerrar caja (celular): sin el aviso "Caja de ayer…"** (`nota` de `openCashCut` solo queda en PC).
- **Crear / editar promoción en celular** (`promoFormPaint`, rama `!pc`, `.prm-cel`): arriba el dibujo (`promoArt`), luego
  **nombre + tipo 2x1/3x2 (`.prm-mini`) o el descuento en la MISMA fila** (`.prm-fila`), Empieza / Termina, compra mínima
  (valor / tienda) y el botón **"Seleccionar productos"** (`.prm-sel-btn`, dice "N productos seleccionados"). Ese botón abre
  otra pantalla (`promoSelAbrir`, copia en `promoSel`) → "Continuar" → **"Confirmar productos"** (`promoSelRevisar`) →
  "Confirmar" (`promoSelConfirmar`) guarda en `promoDraft.productIds` y regresa al formulario; "<" regresa sin cambiar.
  "Crear promoción" va PEGADO abajo (`.prm-pie`). PC igual.
  En "Seleccionar / Confirmar productos" (`.modal-sheet.prm-sel`) la hoja NO se desliza: solo la lista (`.prm-sel-lista`);
  el buscador se queda pegado arriba y el botón abajo (lo pidió el usuario).
  **Continuar / Confirmar van AZULES `#1A73E8`** (`.prm-azul`, 21 dic) y entre Formulario → Seleccionar → Confirmar
  lo de adentro entra DE LADO hacia donde vas (`promoPaso(dir)`: 28px + opacidad, 320 ms; el título y el botón solo se
  funden). Reemplaza ahí el "sube y aparece" genérico de `vp-ia-paso`.
- **Cobrar pedido (celular):** Volver / Cobrar y la mesa van PEGADOS abajo (`.p2-pie`, sticky; en PC `display:contents`).
  **Tipo de servicio**: al abrirlo la hoja baja AL MISMO TIEMPO que se abre (cuadro por cuadro con `requestAnimationFrame`,
  sin esperar a que termine; lo pidió el usuario "al instante"); **al cerrarlo ya no hay
  animación** (solo se quita), `toggleSvcTypes`.

## TECLADO PROPIO DE VENDOPLUS SOLO EN ABRIR CAJA (19 dic 2026, lo pidió el usuario; solo celular ≤699px)
- El teclado del sistema ya NO sale ahí: la casilla va `readonly inputmode="none"` (`vpPadInput`, `data-vpk`) y abajo va
  el teclado propio (`vpPadHTML`, `<style id="vp-teclado-css">`, clases `.vpk*`): 1–9, punto, 0 y borrar, teclas grises
  sin borde que se hunden al apretar (`vpPadDown` en `pointerdown`, `.is-on` = scale .93 + gris más oscuro). Máx. 8 cifras
  y 2 decimales; dispara `input`.
- `openCashOpen` (`sheetClass:'vpk-hoja'`) y `cashAskOpen` (el aviso al vender, dentro de askConfirm: sus botones se
  esconden, lleva una X arriba `.vpk-x`) traen el teclado SIEMPRE abierto y pegado abajo, con el botón verde
  **"Abrir caja"** incluido (`.vpk-go`).
- **Cabe completo sin deslizar en cualquier celular**: la hoja mide `100dvh / --z` con `overflow:hidden` y las teclas,
  separaciones y el botón se adaptan al alto (`clamp(…, Ndvh / var(--z), …)`); en pantallas bajitas (≤740px) se quitan
  el icono y la nota del último corte. Probado en 360×640, 375×667, 390×844 y 430×932.
- **Sin hueco en blanco** (lo pidió el usuario con captura de iPhone): el teclado (`.vpk`, `flex:1`) se queda con todo el
  espacio libre y sus 4 filas crecen (`grid-template-rows:repeat(4, minmax(42px,1fr))`, tope 440px); en celulares altos
  (≥760px) el monto también crece. **El punto "." va como borrar** (sin fondo gris, `.vpk-b`).
- **Cerrar caja ya NO lleva el teclado propio** (lo quitó el usuario): `#ccCounted` es casilla normal con el del sistema.

## RELOJ DE LA CAJA OTRA VEZ VERDE + TECLADO DE NÚMEROS AL ABRIR CAJA (19 dic 2026, lo pidió el usuario)
- El botón del reloj (`.cash-hero-hist`, historial de cortes) regresó a su verde de antes (fondo verde clarito, dibujo verde);
  manda sobre "el reloj ya no va verde".
- **Abrir caja** (`openCashOpen`, `#coOpening`) y el aviso de abrir caja al vender (`cashAskOpen`, `#cgOpening`) ponen el foco
  en la casilla del fondo EN EL MISMO TOQUE (`vpFocoNum`): así se abre el teclado de números también en iPhone y Android
  (`inputmode="decimal"`). `vpFoco` se salta los celulares a propósito; para esto usa `vpFocoNum`.

## CELULAR: SUBSECCIONES ENTRAN COMO LAS SECCIONES (19 dic 2026, lo pidió el usuario: "se ven toscas y el fondo se vuelve gris mientras sube")
- Las hojas a pantalla completa (todo `.modal-sheet` que no es `.modal-card` ni `.vp-media`) ya NO suben enteras desde abajo
  (`vpSheetIn` 100%): usan `vpFsIn` con los tokens `--vp-in-*` (aparece y sube un poco, igual que `vpEntrada`), y su capa
  va BLANCA desde el primer cuadro (sin fondo gris ni la pantalla de atrás asomándose). La salida sigue con `vpSalida`.
  Las de media pantalla (`.vp-media`: carrito, mesas…) siguen subiendo desde abajo con su fondo oscuro.

## CELULAR: CORTE DE CAJA Y DETALLE DE VENTA CON BOTONES PEGADOS ABAJO (19 dic 2026, lo pidió el usuario)
- `openCutDetail` y `openSaleDetail` abren con `sheetClass:'tk-fija'`: la hoja NO se desliza; el ticket va en `.tk-scroll`
  (se desliza solo él si es largo) y los botones en `.tk-pie` pegados abajo con línea fina arriba.
- **Corte de caja: X arriba a la DERECHA, sin "<"**: el encabezado lleva `data-x` y `vpHbar` lo arma como `.vp-hbar-x`
  (hueco | título en medio | X). Úsalo en otras hojas que deban cerrar con X.
- **"Cerrar" del Detalle de venta BLANCO** también en celular (antes azul marino).

## CELULAR: FORMULARIO DE PRODUCTO (19 dic 2026, lo pidió el usuario)
- `pfCelLayout()` (script del formulario, la llama el envoltorio de `openProductForm`, solo ≤699px): **Precio de venta | Coste**
  en una fila (`.pf-two`; "Precio de producción" se llama **"Coste"** en celular, también en `mdOnUnitChange`), la
  **Descripción** justo debajo (ya NO dentro de Opciones avanzadas; en PC sigue adentro) y el botón **Agregar producto /
  Guardar cambios PEGADO abajo** (`.pf-pie`, sticky, la hoja sin relleno abajo).
- Al abrir **Opciones avanzadas** se despliegan con animación y la pantalla **baja sola** hasta dejar el botón cerca de arriba
  (`sh.scrollTo` suave), para que se vea lo que se abrió. El botón de abajo no se mueve.

## CARRITO: QUITAR MÁS BONITO Y SE CIERRA SOLO + CAJA SIN TEMBLOR (19 dic 2026, lo pidió el usuario)
- **Quitar un producto del carrito** (`collapse` en el script de animaciones, lo usan `removeLine`, `changeLineQty` y
  `changeQtyFromGrid`): en DOS tiempos, primero el renglón se desliza a la derecha, se achica a .96 y se desvanece (200 ms,
  solo transform/opacity) y luego se cierra el hueco (220 ms). Antes todo a la vez y se veía tosco.
- **Al quitar el último producto el carrito se cierra solo** (`cartVacioCierra`: reinicia `checkout` como "Vaciar"); las
  mesas (`checkout.floorOrderId`) NO se cierran.
- **"Cerrar caja" presionado sin temblor**: la barrita se llena con `transform:scaleX` (no `width`), el dedo se captura
  (`setPointerCapture`; un movimiento chiquito ya no reinicia), `touch-action:none` y sin el "encoger al apretar" de `.btn:active`.
- **Hoja Cerrar caja (celular)**: Cancelar / Cerrar caja PEGADOS abajo (`.sheet-actions.cc-pie`, sticky, la hoja sin relleno abajo).

## CELULAR: FICHA DEL CLIENTE SENCILLA (19 dic 2026, lo pidió el usuario; manda sobre "FICHA DEL CLIENTE" en celular)
- `openCustomer` en celular (≤699px) arma otra hoja (`.cfx.cfx-cel`): barra de arriba igual ("<" y el nombre en medio) pero
  debajo del nombre va **su número** (antes "Última compra…"), y a la derecha **compartir** (`.cfx-share` → `cfxCompartir`:
  estado de cuenta con el menú de compartir; sin él, WhatsApp). Luego el **saldo GRANDE sin tarjeta** (`.cfx-cel-saldo`):
  negro si debe o está al corriente, **verde `#0FA84C` si tiene a favor**. Abajo **TODOS** los movimientos (sin el tope
  de 60), en renglones con línea fina, y al final **Editar / Eliminar PEGADOS ABAJO**. **Solo se desliza la lista de
  movimientos** (`.cfx-cel > .cfx-movs`, la hoja no se mueve: `.modal-sheet.vp-cust:has(> .cfx-cel)` flex con `overflow:hidden`).
- Se quitaron en celular: Registrar abono, los tres cuadritos, Venderle, Estado de cuenta y los datos de contacto. PC igual.

## SIN DESTELLO GRIS AL CAMBIAR DE HOJA + ROBOT SIN CUADRITO + COMPARTIR TIENDA (19 dic 2026, lo pidió el usuario)
- **Destello gris** (p. ej. Movimientos de hoy → Historial): `vendo-escaner-ia.js` envuelve `openModal` y, cuando cambia el
  título, animaba la HOJA desde `opacity:.25` (se veía la pantalla de atrás). Ahora `vpIaPaso` anima lo de ADENTRO
  (`.modal-sheet.vp-ia-paso > :not(.sheet-grip):not(.vp-hbar)`); la hoja siempre va sólida. No vuelvas a animar la opacidad de la hoja.
- **Robot**: `#vp-mascota` con `-webkit-tap-highlight-color:transparent; outline:none` (tiene tabindex; al tocarlo salía un cuadrito gris).
  Con teclado (`:focus-visible`) sí lleva contorno suave.
- **Tienda digital (celular)**: el botón junto a la ruedita **comparte directo** (`mdShareLink`, menú de compartir del celular;
  sin él copia el link). Arriba de la configuración (`mdConfigCelHTML`, solo activa) va el link y 3 botones
  **Compartir | Abrir tienda | Copiar link** (`.md-cel-link`, `.md-cel-acts`).

## CELULAR: CAJA SIN MOVIMIENTOS Y "CERRAR CAJA" PRESIONADO (19 dic 2026, después; manda sobre la nota de abajo)
- `.cjx` ya NO lleva "+ Movimiento". **El botón blanco ya NO es Historial: es "Movimientos de hoy"** (`openCashMovs`, hoja con `cashMovesHTML`) y ahí, **arriba a la derecha, "Historial"** (`.cjxm-hist` → `openCashHistory(true)`, todos los cortes; su "<" regresa a Movimientos). Abajo de la caja ya no hay lista. Arriba dice **"Tienes en caja:"** y el monto.
- **"Cerrar caja" se deja presionado ~0.9 s** (`cjxHold` / `cjxHoldTap`, `CJX_HOLD_MS`, `.cjx-hold` + `.cjx-fill` que se llena
  de izquierda a derecha); soltar antes no hace nada y un toque corto avisa "Mantén presionado…". Debajo va `.cjx-tip`.
- **Hoja "Cerrar caja" en celular** (19 dic, después): SIN "Se queda en caja para mañana" ni Nota (`keep` queda null), botón
  "Cerrar caja" VERDE (`.btn.primary`), y "Contar billetes y monedas" sin gris al tocarlo (sin tap-highlight ni contorno)
  y con animación al desplegarse (`ccDenomsAnim`, `ontoggle`). PC igual.
- **Hoja "Cerrar caja" en celular**: "Debe haber en efectivo" va HASTA ARRIBA (antes del aviso de caja de otro día) y sin
  tarjeta, número grande centrado (`#modal-layer .pay-due.cc-due` en `max-width:699px`). PC igual.

## CELULAR: CAJA ABIERTA A PANTALLA COMPLETA (19 dic 2026, lo pidió el usuario)
- `renderCash` en celular (≤699px) con la caja abierta ya no es la tarjeta: `.cjx` = arriba SOLO el dinero ("En caja",
  `sum.expected` grande, sin tarjeta, como "Total a cobrar"), debajo en una fila **Historial** (blanco con el reloj, abre
  `cashHistBtn` = los cortes de TODOS los días) | **Cerrar caja** (verde), y abajo los **movimientos de esta caja**
  (`cashMovesHTML`, renglones con línea fina). "+ Movimiento" (`openCashCutSheet`) junto al título da acceso a entrada,
  salida, gasto y corte parcial. PC no cambió.
- **El reloj ya no va verde** (también en la tarjeta de caja cerrada): blanco con borde, dibujo oscuro.

## CAJA PENDIENTE SIN BRINCO AL ENTRAR (19 dic 2026, lo pidió el usuario: "la caja se hace grande y chica y luego queda normal")
- El aviso "Tienes un cierre de caja pendiente" (`cashStalePanelHTML`, `#ccStale`) se dibujaba arriba y 2 cuadros después
  `cashStaleFit` le ponía el alto y brincaba al centro; en cada redibujo (nube, render) volvía a empezar chico.
- Ahora `cashStaleFitSoon` mide en una **microtarea** (antes de pintar), mide como si `#view` ya hubiera terminado su entrada
  (igual que `fitCm`) y guarda el alto en `window.__ccStaleH`, que el HTML ya trae puesto en cada redibujo.
  El piso también cuenta la barra de abajo del celular (`#vpCelNav`).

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

## LIMPIEZA Y SIN PARPADEO AL ENTRAR (18 dic 2026, lo pidió el usuario: "elimina lo que no sirve" y "pantallas o iconos que parpadean al entrar")
- **Parpadeo:** la entrada de cada sección (`vpEntrada` desde el `render` de vp-dock) y la de entrar a la cuenta (`vpEntradaApp`
  en `finishAuth`) arrancaban 1-2 cuadros DESPUÉS de dibujar (`requestAnimationFrame`): la pantalla se pintaba completa, se escondía y
  volvía a aparecer. Ahora arrancan en el MISMO momento en que se dibuja. **No regreses el `requestAnimationFrame`.**
- **Se borró lo que ya nadie usaba** (escaneo con acorn: funciones declaradas que ningún código llama, quitando comentarios):
  `refreshStatsCharts`, `setStatsPeriod`, `selectStatsBucket`, `pmMas`, `pmColor`, `pmNom`, `pmAbrirLista`, `pmFoco`, `userAvatar`,
  `usersSubtitle`, `salesPeriodFilterHTML` y en vendo-premium.js `tarjetaHTML`, `cabeceraHTML`; y las fotos `img/auth-foto-h/v.webp`
  y `img/auth-tienda.webp`. El CSS sin usar ya se había limpiado el 15 dic. Apps de delivery y NFC siguen en el código (apagados). Comandas se borró después (ver arriba).

## SIN "ACEPTAR" EN LA TIENDA DIGITAL + CAJA OPCIONAL + USUARIOS EN LUGAR DE COMANDAS (18 dic 2026, lo pidió el usuario)
- **Los pedidos de la Tienda digital entran DIRECTO a "Por cobrar"** (ya no hay "Por aceptar"): `mdiAutoAcepta(list)` corre
  dentro de `MDI.save` y pasa todo `status:'nuevo'` a `'confirmado'` (+ `mpArm`/`stArm` como al aceptar). Así aplica a los que
  bajan de la nube, de otro aparato y a los viejos. Los otros aparatos avisan con `mdiRecienLlego` (por cobrar y de hace < 10 min).
  La lista dice "N por cobrar" y la campana "pedidos por cobrar". `mdiConfirm` y la pantalla del pedido "nuevo" ya no se usan.
  Ojo: sin el paso de aceptar ya no se pide el costo de envío ni el tiempo; si el envío no viene de la configuración, se cobra sin envío.
- **Caja y corte se puede quitar** (Ajustes / Perfil → Preferencias → "Caja y corte", `openCajaSettings`, `setCajaOn`, solo el Dueño):
  `posCfg().cajaOff`. Apagada = `cashReadyForSale()` siempre true (se vende sin abrir caja), sin aviso de corte pendiente
  (`cashStalePanelHTML`, campana) y "Caja" no sale en Secciones (`navBtns`). PC y celular.
- **Comandas se quitó de Secciones en celular Y PC** (`navBtns`); en celular Usuarios va en su lugar (antes de Stripe) y ya no está en Perfil. Después se borró todo el código de Comandas (ver arriba).

## CELULAR: BARRA BLANCA FIJA CON "<" Y EL NOMBRE EN MEDIO, SOLO EN SUBSECCIONES (16-17 dic 2026, lo pidió el usuario con captura de Facebook)
- **Las secciones (Clientes, Caja, Perfil…) van COMO ANTES** (17 dic, lo pidió el usuario): "VendoPlus | < Nombre", campana y usuario.
  Se borró el bloque `.topbar:has(.vp-back…)` que las centraba. La barra fija es SOLO para subsecciones y pantallas aparte.
- **iPhone, arriba se veía lo de atrás**: la hoja tenía relleno arriba y Safari pega lo `sticky` DEBAJO del relleno del que se
  desliza. Ahora la hoja con barra (`:has(> .sheet-header.vp-hbar)`, `.vp-cust`, `.vz-fs-in`) va con `padding-top:0`, la barra sin
  margen negativo, pegada en 0, y su relleno de arriba es `calc(env(safe-area-inset-top) / var(--z))` (dentro del zoom env() se encoge).
- **Hojas a pantalla completa** (subsecciones: Cobro e IVA, Configuración de la Tienda digital, Tipo de servicio, producto, promoción…):
  `vpHbar()` (script `vp-dock`, MutationObserver en `#modal-layer`, solo ≤699px) arregla su `.sheet-header`: le pone `.vp-hbar`
  (sticky arriba, blanca), usa su `.sheet-back` o su `.sheet-close` como "<" (la X se cambia por `chevronLeft`, hace lo mismo
  que antes), el título va en `.vp-hb-tit` (en medio) y lo demás en `.vp-hb-r` (derecha). Si hay back y X, la X se esconde.
  `.modal-card` y `.vp-media` no se tocan.
- **Pantallas aparte con su propio "<"**: gráfica grande y Estadísticas detalladas (`.vz-fs-top`, sticky), ficha del cliente
  (`.cfx-top`, sticky, X → "<" en celular, sin el círculo de iniciales), Stripe (`.stf-top-in`, sin logo), pago de Stripe
  (`.stpf-top`), Extras (`.pmf-top`) y formularios de usuarios de Comandas (`.cmf-top-in`): flechita sin cuadro a la
  izquierda y título centrado. PC y tablet no cambian.

## CELULAR: CONFIGURACIÓN DE LA TIENDA DIGITAL COMO AJUSTES (16 dic 2026, lo pidió el usuario)
- La ruedita de la Tienda digital (celular) abre DIRECTO la configuración (`mdSetCfgVisible(true)`); el link
  (copiar / abrir / compartir) quedó en un botón aparte junto a la ruedita (`mdOpenLinkSheet`, icono `share`).
- `mdConfigHTML` en celular = `mdConfigCelHTML` (renglones `.acc-row` como Ajustes), SOLO: Tu negocio (Nombre, WhatsApp)
  · Apariencia (Banner, Color, Logo) · Pedidos (Tipo de servicio) · Métodos de pago (efectivo con apagador `mdSetCash`,
  Transferencia, Pago con tarjeta) · Horario. Se quitaron ahí: tarjeta de estado/link, Productos del menú, Recibir pedidos,
  Generar link nuevo. Al final van "Recibir pedidos" (apagador) y "Desactivar Tienda digital". Lo que falta sale en rojo (`.md-cel-falta`). PC sigue igual.
- **Tipo de servicio** (`mdRenderDeliveryForm`, también PC): Solo en tienda (`on:false`) | Servicio a domicilio (`on:true`)
  | Cocina fantasma (`on:true, ghost:true`: el cliente solo ve "Servicio a domicilio"). `delivery.ghost` se publica.
- `payments.cash` (por defecto true) se publica; con `false` el cliente no ve Efectivo (si no queda ninguna forma, sale Efectivo).
- Celular: la casilla "¿Tu producto es un combo?" va VERDE `#16C15B` (en PC sigue azul).

## CELULAR: PERFIL = AJUSTES (16 dic 2026, lo pidió el usuario; "ahorita solo celular")
- En celular el círculo del usuario (`vpChipClick`) abre `account` (Ajustes) y arriba dice **"Perfil"** (`vpTopName`);
  la pantalla también se titula "Perfil" y lleva el monito en círculo gris `#F1F3F5`, nunca la letra.
- **Secciones (celular) ya NO lleva Ajustes, Horario del negocio ni Usuarios** (`navBtns`, `cel`): quedan Caja, Clientes,
  Promociones, Graficas, (Apps), Comandas y Stripe al final.
- Horario del negocio es renglón de "Mi negocio" en Perfil (`ajFilas`, solo `!ajEsPC()` y dueño). Usuarios volvió a Secciones el 18 dic.
  PC y tablet no cambiaron (allá sigue la sección `profile` aparte).

## SE PROBÓ EL ESTILO UBER EATS Y SE REGRESÓ (16 dic 2026, lo último)
- Se probó un estilo tipo Uber Eats (iconos de línea fina, buscadores y pastillas grises, botones negros) y un
  acomodo tipo POS en PC para Caja, Clientes, Historial y Horario. **El usuario pidió regresar el diseño a como
  estaba antes**: se quitó todo eso (commits 2aeba54 y 77cb5e2 revertidos). No lo vuelvas a poner sin que lo pida.

## APP MÁS PROFESIONAL: CAJAS Y LETRA (15 dic 2026, lo pidió el usuario: "se ve muy IA")
- Se probaron iconos de Phosphor y quitar el azul / azul marino, y **el usuario pidió regresar los iconos y los
  colores de antes**. No los vuelvas a cambiar sin que lo pida. Se quedó lo siguiente:
- **Sin sombras en tarjetas y cajas** (`--elev-1/2`, `--shadow-card` transparentes; se borraron las sombras suaves y
  los brillos de color debajo de botones). Solo flota con sombra lo que flota (avisos, menús, barra del carrito).
  Listas de Inventario e Historial en celular = renglones con línea fina, sin recuadro. Cobrar: secciones separadas
  por una línea, sin cajas dentro de la hoja. Cuadritos de números (`.mdi-today`) planos en gris `#F6F7F9`.
  **Los botones conservan su borde** (el usuario rechazó botones grises sin borde el 13 dic).
- **Letra:** se quitó el bloque que achicaba la letra en PC ("PC: diseño más compacto") y el PC va un poco más
  grande: `--z = screen.width / 1700` (antes 1850; mínimo .6).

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

## ENTRADAS: SUBEN MÁS Y SE SIENTEN FLUIDAS (16 dic 2026, lo pidió el usuario: "la animación para entrar a cada sección ya no se nota; deben ser de subida de abajo a arriba, fluidas en PC y en celular aparte") — MANDA SOBRE "ANIMACIONES MÁS RÁPIDAS Y SUAVES" (14 dic)
- Todas las entradas salen ahora de **tokens en el primer `:root`**, uno solo para toda la app:
  `--vp-in-dy` (cuánto sube), `--vp-in-ms` (cuánto dura), `--vp-in-ease`, y `--vp-out-*` para las salidas.
  **Celular 24px / .38s; PC 30px / .44s** (los de PC van en el bloque `@media (min-width:1100px), (min-width:900px) and (pointer:fine)`).
  Antes eran 14px / .22s para todo y el usuario ya no veía nada. **No las regreses a 14px / .22s.**
- **Curva `cubic-bezier(.33,1,.68,1)`** (easeOutCubic). Se probó la exponencial `cubic-bezier(.16,1,.3,1)` y
  **no sirve**: se come el recorrido en los primeros 100 ms y el resto es movimiento de menos de un píxel, o sea
  se ve igual de "nada". Sin rebote (el usuario no los quiere).
- Los usan, por los tokens: `vpEntrada` (secciones), `vpEntraPant`, `vpEntraHoja`, `vpFsIn`, `dmFullIn`, `dmEnt`,
  `dmIn`, `obIn`, `vpRise`, el buscador de la Tienda digital (`.cgs`) y las pantallas de Stripe (`.stf-page`).
  Si cambias las medidas, cámbialas SOLO en el `:root`.
- **`vpEntrada` espera DOS cuadros (`delay:32`, `fill:'backwards'`)**: justo después de cambiar el HTML el
  navegador tiene que acomodar y pintar toda la sección nueva y esos cuadros se comían el principio de la
  animación (se veía a tirones). Con el retraso ese trabajo pasa con la pantalla todavía invisible. No lo quites.
- **`#view{ will-change:opacity }` ya NO es solo de Apple** (`vp-webkit-css`): también en Chrome y Android la capa
  se armaba y se tiraba en cada entrada y se sentía a tirones. Sigue siendo `opacity`, **NUNCA `transform`**
  (eso cambia a quién se pegan los `position:fixed` de adentro y regresa el brinquito de iPhone).

## EL ROBOT YA NO SE TELETRANSPORTA AL ENTRAR (16 dic 2026, lo pidió el usuario: "aparece en un lado y luego se teletransporta a otro")
- **La causa era `#vp-mascota.vp-oculta`**: además de desvanecerlo le ponía OTRO `transform`
  (`translateY(16px) scale(.72)`) encima del que lo coloca, así que al volver a verse la transición lo hacía
  **viajar desde la esquina de arriba** hasta su lugar. Ahora `vp-oculta` **solo desvanece**
  (`opacity:0; pointer-events:none`) y el `transform` del robot es SIEMPRE su posición. No le regreses el transform.
- `pintar()` (vendo-mascota.js) se rehizo: espera a que existan `--topbar-h` y `--nav-h` (la app las mide después
  de dibujarse; máximo 400 ms y si no se coloca con 56/76), mientras tanto va **invisible** con `vp-sincolocar`
  (es `visibility`, no `opacity`: la entrada a la app anima la opacidad y la taparía), y la **primera** vez se
  coloca sin transición (se lee `offsetWidth` antes de quitar la clase). Si la posición no cambió, ni se toca.
- **El alto de la pantalla se estabiliza** (`altoEstable`): en el celular la barra del navegador aparece y
  desaparece al deslizar y cambiaba `innerHeight` 60-120 px; antes el robot se movía solo en cada deslizada.
  Solo se vuelve a medir si cambia el ancho o el alto cambia 140 px o más (o al girar el aparato).
- La transición de recolocarse pasó de `.26s cubic-bezier(.34,1.3,.64,1)` (rebotaba) a `.34s cubic-bezier(.2,.8,.2,1)`.


## LIMPIEZA DE CSS QUE NUNCA SE APLICABA (15 dic 2026, lo pidió el usuario: "elimina el diseño de abajo")
- Se borraron de index.html, SIN cambiar nada de cómo se ve: 271 reglas y 22 selectores más cuyas clases/ids ya no
  pone NINGÚN código (de pantallas que ya no existen: `mdn-*`, `mdi2-*`, `hist-week*`, `chart-*`, `auth-photo`…) y 27
  declaraciones tapadas por otra regla con el MISMO selector y el mismo @media. Se comprobó con el estilo calculado de
  cada elemento en 34 pantallas (PC y celular) antes y después: cero diferencias.
- Las clases de Leaflet (`leaflet-*`) se bajan de internet: no se ven en el código pero SÍ se usan. No las borres.
- Lo que una regla MÁS específica tapa (p. ej. `vp-cel-original` encima de las de PC) no se borró: eso no se puede
  demostrar seguro sin probar cada estado. Al rediseñar una pantalla, borra ahí mismo lo viejo que ya no aplique.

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

## USUARIO CON EL MONITO, NUNCA LA LETRA, TAMBIÉN EN CELULAR (15 dic 2026, lo último; manda sobre "en celular sigue la letra")
- Arriba (`.topbar .avatar-btn`), en Perfil (`.vpp-av`, `renderProfile`) y al elegir usuario / NIP (`.up-avatar`) va la
  foto o, si no hay, el **monito** en círculo gris `#F1F3F5` con el dibujo `#16213E`. Se quitaron de `vp-cel-original`
  las reglas que ponían la letra en blanco sobre azul marino. No las regreses.

## CELULAR: BARRA DE ABAJO COMO ANTES CON CARRITO EN MEDIO (15 dic 2026, lo último; manda sobre "cuadritos y ruedita" y "accesos directos" en celular)
- En celular abajo va la barra `#vpCelNav` (`.vp-celnav`, `.vp-cn`, script `vp-dock`: `pintarCelNav`): **Historial,
  Inventario | círculo BLANCO levantado con el carrito de súper (`cart`, Nueva venta, sin texto; NUNCA verde) |
  Tienda digital, Secciones** (los cuadritos abren `vpAppsToggle`). La elegida va en `#16213E`, las demás gris.
  El carrito también va GRIS y solo se pone oscuro en Nueva venta. **En Secciones (celular) NO salen Ventas,
  Inventario, Historial ni Tienda digital** (ya están en la barra).
  Con Secciones abierta la barra sigue encima (z 71) y "Secciones" se marca.
- En celular ya NO se ven los cuadritos sueltos, la ruedita ni los accesos directos (`tipoAtajos()` solo da 'pc'):
  **Ajustes va al final de Secciones, justo antes de Stripe** (Stripe siempre al final; `navBtns`, solo celular). PC y tablet no cambian.
- `--nav-h` en celular = alto de la barra + 8 (así "Ver carrito" y los avisos quedan arriba de ella).

## SIN PREGUNTAS: AL VERIFICAR EL CÓDIGO ENTRA DIRECTO + ENTRADAS QUE SE ABREN DESDE EL BOTÓN (15 dic 2026, lo último; manda sobre las notas de preguntas de abajo)
- **Ya NO hay preguntas** (intro, ¿Cómo vendes?, mesas, equipo, antigüedad ni "¡Todo listo!"): se borraron `obIntroHTML`,
  `obPregHTML`, `obPick`, `obResumen`, `obListoHTML`, `obPasos`, `obSig`, `obAtras` y sus estilos `.ob-q*` / `.ob-medalla`.
  `OB_PREG` solo guarda la lista de "Tipo de comida" (`q_cocina`) del formulario. `OB_FLUJO = ['datos']` (respaldo).
- Formulario → código → **`obCrearEnNube()`** (pone la contraseña, aparta el teléfono y `Cloud.afterLogin(true)` →
  `saveRegistrationName`) → entra a VendoPlus. Sin nube: `saveRegistrationName` directo. `datos` dice "Crear cuenta".
- **Entrar a la app** (`finishAuth`, 15 dic, lo último): la pantalla de acceso se MUEVE a una capa encima (sin ids ni
  toques), se agranda a 1.06 y se desvanece (340 ms) mientras **TODA la app entra junta** (`vpEntradaApp`): encabezado,
  `#view`, pedido de PC, barra de abajo, cuadritos/ruedita y robot aparecen y suben (520 ms, solo opacidad + translateY
  en cada pieza, nunca en `.app`). Ya NO se abre desde el botón (el usuario pidió "animación de entrada"; se borró `obUltimoToque`).
- **Secciones: la entrada de SIEMPRE** (sube 14px, 220 ms). Se probó abrirlas desde el cuadro de Secciones y el
  usuario pidió regresar la de antes: no la cambies. `vpEntrada(el)` ya no recibe rectángulo.
- **Bienvenida (`obEntradaInicio`) espera** (máx. 4 s) a que se vaya el splash, se quite `vp-cargando` y la foto
  esté lista; mientras, foto, texto y botón van con opacidad 0. Antes usaba un retraso fijo y con internet lento no se veía.

## TÉRMINOS COMPLETOS POR PAÍS + UN TELÉFONO POR CUENTA (15 dic 2026, lo último)
- **Los términos abren en OTRA PESTAÑA** (`openTerms` → `legal.html?pais=MX&doc=t|p`, página aparte que carga
  `vendo-legal.js`; ya no es una capa dentro de la app ni existe `vp-legal-css` en index.html). Pantalla completa, sin
  scroll de página (solo se desliza el documento).
- **"Tipo de comida" = lista PROPIA** (`.ob-dd`, `obDdAbrir` / `obDdElegir` / `obDdCerrar`), no el select nativo: blanca,
  borde fino, esquinas 4px, renglones 14px y lo elegido / al pasar en gris `#E5E5E5`. Igual en PC, Android e iPhone.
- **"Comenzar" = la pantalla nueva se abre DESDE EL BOTÓN con un recorte (clip-path) con la forma del botón que crece
  hasta llenar la pantalla** (640 ms, `cubic-bezier(.76,0,.24,1)`), la foto se acomoda de 1.12 a 1 y sube el cuadro blanco.
  **SIN verde.** Se probó cambiarla por un zoom (crece de .72 y aparece) y el usuario pidió regresar ESTA: no la cambies.
- **Celular: franja blanca DELGADA arriba, sin logo** (`.ob-hdr`, safe-area + 6px, solo pantallas con foto, ≤699px):
  la zona de la hora se ve blanca y no del color de la foto. El html del acceso va blanco; la capa lleva el color de abajo de la foto.
- **iPhone: en el acceso la página es un documento normal** (`html.vp-ob-foto`, puesto por `obFotoAbajo`): `#authLayer`
  deja de ser fijo (`position:absolute`) y mide `max(100lvh, 100svh + 90px) + safe-area + 60px` (la foto llega hasta el fondo, sin raya de color); la foto llega hasta abajo detrás de la barra
  de Safari y se puede deslizar un poquito (lo pidió el usuario, como Rappi). El contenido se acomoda arriba de la barra
  (`--ob-barra` en el padding de abajo). Ya NO hay foto en el fondo del html ni se re-mide al cambiar el alto (temblaba).
  **Al soltar, la página REGRESA sola hasta arriba** (`obSnapArriba`, scroll suave): si no, se quedaba movida con el
  formulario debajo de la hora. Con el teclado abierto no se toca (Safari acomoda la casilla) y al cerrarlo regresa.
  Mientras está `vp-ob-foto`, `window.scrollTo` NO se manda al body (vp-dock `on()`). Fondo atrás siempre BLANCO (arriba
  se veía rosita). Se probó volver a fija con el teclado (`vp-ob-tecla`) y quedaba blanco abajo: no lo regreses.
- iPhone: el fondo de `.ob`, `#authLayer` y `html` toma el color promedio de la orilla de abajo de la foto
  (`obTonoAbajo`): Safari pinta su barra con ese color en vez de blanco.
- **Verde del acceso = `#34C85A`** en TODAS las pantallas de registro e inicio de sesión (el de "inicia sesión"); dentro del cuadro blanco los botones `.ob-btn` van como "Registrar restaurante" (48px, esquinas 8px, gris `#EDEDED` apagado). Sin barra de scroll (`.ob-scroll`).
- **"Registra tu restaurante" cabe SIEMPRE sin deslizar** (`obRgFit`: si no cabe se achica parejo con `--rgf`, mín. .55).
- `openTerms(doc)` abre **"VendoPlus Legal"** a pantalla completa (como la página legal que mandó el usuario):
  `vendo-legal.js` (se baja la primera vez), países arriba (se deslizan de lado, el elegido en verde), pestañas
  "Términos y Condiciones" / "Aviso de Privacidad" y el documento COMPLETO. México y España en español; los demás en
  inglés con su ley y autoridad de datos (`P` en vendo-legal.js). Estilos `vp-legal-css` (clases `.vlg*`).
  `EMPRESA` (razón social y domicilio) va vacío: el usuario debe darlos. Lo ideal es que un abogado lo revise.
- **Un número de teléfono = una sola cuenta** (no se manda nada al número): antes de mandar el código, `obTelLibre`
  (rpc `vp_tel_libre`) y al crear la cuenta `obTelReclamar` (rpc `vp_tel_reclamar`, tabla `vp_telefonos`, lada + dígitos).
  Si las funciones no existen en Supabase, el registro NO se bloquea.

## REGISTRO TIPO RAPPI, IGUAL A LA IMAGEN (15 dic 2026, lo último; manda sobre la nota de abajo)
- `obChooseHTML` copia la imagen que mandó el usuario (clases `.ob-rg*`): título centrado 28/600 negro, "¿Ya tienes cuenta?
  inicia sesión" (link verde `#34C85A` subrayado), casillas de 50px con borde `#E0E0E0` y esquinas 8px, letra 14px,
  gris `#666` sin iconos a la izquierda. Filas: Nombre del restaurante | **Tipo de comida** (select; si se eligió aquí, la
  pregunta de comida se salta: `authState.regForm`), Dirección con pin relleno (`obDirUbicar`), **Prefijo | Tu móvil**
  (el prefijo es el país `OB_LADA` y cambia el idioma; ya no hay bandera en esta pantalla; se guarda `business.phone`) +
  "Se requiere un número de WhatsApp", E-mail del responsable, Crea una contraseña (ojo tachado relleno, `obRgVer`),
  casilla verde cuadrada "Autorizo expresamente…" y botón de 48px esquinas 8px: gris `#EDEDED` apagado, verde `#34C85A`.
  El formulario va SIN el zoom de la app (`zoom:calc(1 / var(--z))`) para medir lo mismo que la imagen en PC.
  En celular (≤460px) nombre y tipo de comida van uno debajo del otro.

## REGISTRO = FORMULARIO DEL RESTAURANTE (15 dic 2026, lo último; manda sobre "Completa tus datos" y "Usamos cookies")
- "¿Cómo quieres empezar?" ya no existe: la pantalla `choose` (`obChooseHTML`) es **"Registra tu restaurante"** (como Rappi):
  nombre del restaurante (`regBiz`), **dirección** (`regDir`, escrita o con el icono de ubicación a la derecha:
  `obDirUbicar` → `mdGeolocate` + nominatim de OpenStreetMap; guarda `reg.lat/lng`), correo (`authEmail`), contraseña
  (`authPw`, solo con nube, mín. 8) y **otra vez la casilla** "Acepto los términos y condiciones y autorizo a VendoPlus a
  tratar mis datos personales" (`authState.terms`, `.ob-terms`/`.ob-chk`). Botón "Registrar restaurante" (`authEmailBtn`,
  `obRegFormListo`) manda el código; abajo "¿Ya tienes cuenta? Iniciar sesión". **Ya no hay aviso de cookies.**
- Después del código va DIRECTO a `intro` → preguntas → `listo` → "Crear cuenta" (pone la contraseña del formulario).
  Sin nombre de la persona: el dueño se llama como el restaurante. `datos` solo es de respaldo (`authState.regDatos`):
  nombre y dirección del restaurante si entraron sin el formulario. Se guarda `business.address` y `business.ubicacion`.
- La pantalla `signup` se borró (`authEmailHTML` es solo Iniciar sesión). **El cuadro blanco va SIN esquinas redondas.**

## REGISTRO: DATOS + PREGUNTAS DEL RESTAURANTE (15 dic 2026, lo último; manda sobre "nombre, negocio, giro, equipo")
- VendoPlus es SOLO para restaurantes: ya no hay pregunta de giro (se guarda `business.giro = 'restaurante'` solo).
- Después de verificar el correo: **"Completa tus datos"** (`datos`, `obDatosHTML`): nombre, nombre del restaurante,
  el correo SOLO para ver con "✓ Verificado", contraseña y confirmar (`authPw2`, `authPw3`; aviso si no coinciden).
  "Continuar" NO guarda nada. Luego `intro` ("Ahora, unas breves preguntas…") y las preguntas en tarjetas de 2
  columnas (`OB_PREG`, `obPregHTML`, `obPick`): ¿Cómo vendes? (varias + Continuar), tipo de comida, mesas (se salta
  si no vende en el local, `obPasos`), equipo y antigüedad (estas avanzan solas al tocar). Al final `listo`
  ("¡Todo listo, …!" + resumen) con **"Crear cuenta"** (`obCrearCuenta`): ahí se pone la contraseña en Supabase
  (`updateUser`, `vendo_pw`), `Cloud.afterLogin(true)` ve el registro completo (`obRegCompleto`) y
  `saveRegistrationName` guarda nombre, negocio, `team` y `business.preguntas`. Se puede regresar en todo momento.
- Entre pasos (`OB_FLUJO`) el cuadro blanco se queda, cambia de alto suave y el contenido se desliza hacia donde
  vas (`.ob-paso.ob-f/.ob-b`); la barrita avanza animada. Botones con icono (flecha / palomita).
- **Cada casilla de "datos" lleva su icono a la izquierda** (`obCampoHTML`, `.ob-campo`, `OB_IC_PERSONA / RESTAURANTE /
  CORREO / CANDADO / CANDADO_OK`) y el correo va SIN "Verificado" (lo quitó el usuario). **"Ver" de TODAS las
  contraseñas es un ojito** (`OB_IC_OJO` / `OB_IC_OJO_NO`, `obPwVer`).
- **Sin casilla de términos** en "Crea tu cuenta" (lo pidió el usuario): al llegar sale una hojita **"Usamos cookies"**
  (`obCookiesAbrir`, `#obCookies`, usa `.ob-pais`; tarjeta EN MEDIO también en celular y SIN fondo gris atrás) con el link a los términos y el botón verde "Aceptar"
  (`obCookiesAceptar`, se recuerda en el aparato: `localStorage vp_cookies`). Sin aceptarla no se envía el código.
- **Transiciones suaves en TODO el registro** (15 dic, lo pidió el usuario: "se ve tosca"): entre cualquier pantalla
  con foto (`OB_ORDEN`: choose, login, forgot, signup, otp y el flujo) la foto NO se recarga (se reusa el mismo
  `.ob-bg`), el cuadro blanco se queda y cambia de alto, y el contenido se desliza (`.ob-paso`). La bienvenida
  entra con `obEntradaInicio` (foto aparece y se acomoda, sube el texto y luego el botón; espera al splash).
- Ya no existen `setpw`, `name`, `biz`, `giro`, `team` (pantallas), `authSetPwHTML`, `createAccount`, `OB_GIRO_*`.

## REGISTRO: FOTO DE COMIDA + CUADRO BLANCO + "COMENZAR" QUE CRECE (14 dic 2026, lo último; manda sobre la nota de abajo)
- **Bienvenida con foto propia (14 dic, después; manda sobre "toda blanca")**: según el diseño que mandó el usuario,
  `img/inicio-fondo-v.webp` (celular) / `-h` (PC) con mucho blanco; arriba (celular, centrado) o a la izquierda (PC) el
  **LOGO de VendoPlus** (`ICONS.logo`, no la palabra), "Gestiona y vende tu negocio, más fácil" (`welcome_t`, 700) y
  "Controla tus ventas, inventario y pedidos desde un solo lugar." (`welcome_s`, `.ob-big-s`); "Comenzar" negro abajo.
  **"Comenzar" de la bienvenida = pastilla VERDE `#3A9E37`** como el diseño del usuario; al crecer, la pantalla
  nueva empieza del color del botón.
  En celular la foto SIEMPRE llena la pantalla (`cover`, pegada abajo): **nada de cortarla con desvanecido a blanco**
  (se probó al 57 % y en iPhone se veía la transición; el usuario no la quiere). Solo un velo blanco suave arriba para
  que se lea el texto. Tablet parada: texto arriba. PC 4:3 = foto a lo ancho pegada abajo. Bandera en PC arriba a la derecha.
- **Las demás pantallas** (`choose`, correo, código, contraseña, nombre, negocio, giro, equipo) van con la
  **foto de comida de fondo** (`img/auth-fondo-v.webp` en vertical, `-h` en horizontal/PC, `<picture>` con
  `object-fit:cover`: llena cualquier celular o PC) y **en medio un cuadro blanco** (`.ob-con-fondo .ob-box`)
  con el "<" y la bandera o la barrita de avance arriba. Estructura: `.ob > .ob-bg + .ob-scroll > .ob-box` (`obShellHTML`).
- **TODOS los botones del registro VERDES `#3A9E37` en pastilla, NINGUNO negro** (14 dic, lo último; manda sobre
  "sin verde"): principales verdes con letra blanca; en "¿Cómo quieres empezar?" **Iniciar sesión = verde** y
  **Crear cuenta = blanco** con borde; lo elegido (giro, equipo, casilla), la barrita de avance y el color con el
  que crece "Comenzar" también en ese verde. **"¿Cómo quieres empezar?" ya NO lleva "<"** (no se regresa a la bienvenida).
- **Logo chico**: 62px en celular, 80px en las demás pantallas de PC y 84px en la bienvenida de PC, ahí CENTRADO
  sobre el texto (`margin:0 auto`).
- **"Comenzar" se abre desde el botón** (`obComenzar`): la pantalla nueva crece con `clip-path: inset(... round)`
  desde el botón hasta llenar la pantalla (640 ms, `cubic-bezier(.76,0,.24,1)`), empieza del color del botón
  (`.ob-tinte`) y se desvanece, la foto se acomoda de 1.12 a 1 y el cuadro blanco sube al final. Respeta "menos movimiento".

## REGISTRO E INICIO DE SESIÓN NUEVOS, BLANCOS (14 dic 2026, lo pidió el usuario)
- Pantallas `welcome → choose → signup/login → otp → setpw → name → biz → giro → team` con su propio diseño
  (`.ob*`, `<style id="vp-onboarding-css">`): **fondo BLANCO** (se probó oscuro y el usuario lo cambió), letra de
  VendoPlus (`var(--sans)`), botones `#111827` (ver nota de arriba), casillas blancas con
  borde `#E5E7EB` (foco `#D1D5DB`), lo elegido en verde (ver nota de arriba). **SIN dibujos** (el usuario los quitó).
  `renderAuth` manda esas a `obRender()` (`OB_SCREENS`); `users`, `userpin` y `trial` siguen con el diseño de antes.
  En tablet/PC todo va junto al centro de la pantalla.
- Bienvenida: logo, "Empieza a organizar todo y lleva tu negocio al siguiente nivel con VendoPlus" + "Comenzar".
  Luego "¿Ya tienes cuenta? Iniciar sesión" / "¿No tienes cuenta? Crear cuenta".
  Iniciar sesión = solo correo y contraseña. Misma lógica de código y nube (mismos ids: `authEmail`, `authPw`,
  `termsRow`, `otp0…`, `otpBtn`, `resendArea`, `authPw2`, `pwBtn`, `fEmail`, `fCode`, `fPw`, `fBtn`).
- **País arriba = bandera EN CÍRCULO** (imagen `img/banderas/<cc>.svg`, de circle-flags MIT, nunca emoji ni
  letras "MX"; `obFlag`, `obPaisAbrir`): solo países de Stripe (`OB_PAISES`), se guarda en `vp_pais` y en
  `u.country`. Cambia el idioma SOLO de estas pantallas (`OB_IDIOMA`, `obT`, `OB_TXT`, `OB_GIRO_TXT`, `OB_BUSY`):
  es / en / pt / fr / de / it. El resto de la app y los avisos siguen en español.
- Registro en pantallas separadas: nombre, negocio, giro (2 columnas, iconos `OB_GIRO_IC` — el usuario hará
  los suyos) y cuántas personas trabajan (`business.team`, no se usa en nada). `saveRegistrationName` guarda todo.
- Se quitaron la foto de bienvenida (`auth-foto-h/v`, `auth-tienda` ya no se precargan) y el letrero de la tienda.

## ANIMACIONES MÁS RÁPIDAS Y SUAVES + CAJA SIN SOLAPAS DE ARRIBA (14 dic 2026, lo pidió el usuario)
- El usuario sintió la "fluidez" lenta y rara. TODAS las entradas (secciones `vpEntrada`, `vpEntraPant`,
  `vpEntraHoja`, `vpFsIn`, `dmFullIn`, `dmEnt`, buscador `.cgs`, Stripe `.stf-page`) ahora: **220 ms, suben
  solo 14px**, curva `cubic-bezier(.2,.8,.2,1)`. Las salidas (`vpSalida`, `pmCerrar`): **150 ms, bajan 10px**,
  opacidad y movimiento con la misma curva. No las regreses a 340 ms / 34px.
- Iconos nuevos del formulario de producto (lo pidió el usuario con imagen): `pfExtras` (capas + círculo con "+"),
  `pfStock` (caja + tablita con palomitas), `pfSize` (etiqueta + flechas ↔) en Extras, Existencias y Tamaño.
- `boxOpen`: se quitaron las 2 solapas de ATRÁS (las de arriba, se veían más grandes). Quedan las 2 de enfrente.
  Donde abajo diga 340 ms / 34px, ya es 220 ms / 14px.

## ANIMACIÓN DE SALIDA + CAJA ABIERTA NUEVA (13 dic 2026, lo pidió el usuario) — manda sobre "NUNCA DE SALIDA"
- **Ahora SÍ hay animación de salida** en hojas y pantallas: `closeModal`, `dmCloseSheet` (Tienda digital del cliente)
  y `pmCerrar` (Extras). `vpSalida(nodo, ghost)` pasa la hoja a `#modal-ghost` / `#dmGhost` (sin toques, sin ids) y
  la baja 34px desvaneciéndola en 220 ms (lo contrario de la entrada). La real se quita al instante. Respeta
  "menos movimiento". Las secciones siguen sin salida (solo entrada).
- **Dibujo `boxOpen`** (Inventario vacío): caja abierta de verdad, 4 solapas y el hueco de adentro gris. Ya NO lleva
  la media bola que "salía" de la caja. El "+" va en su círculo (verde celular / azul PC) arriba a la derecha.

## REBOTE AL LLEGAR AL TOPE + FRANJA DE ABAJO TAPA LOS TOQUES (13 dic 2026, lo pidió el usuario)
- En iPhone el body (`html.vp-ios-scroll body`) iba con `overscroll-behavior-y:none`: al llegar arriba o abajo se
  frenaba seco ("se queda estancado"). Ahora `contain`: rebota como la lista del carrito y no arrastra lo de atrás.
  También el chat del robot (`.vp-ch-msgs`). **No pongas `overscroll-behavior:none` en nada que se deslice.**
- La franja blanca de abajo (`.app::after`, celular y PC) ahora es `pointer-events:auto`: lo que pasa por debajo
  NO se puede presionar a través de ella. Los cuadritos, la ruedita y los accesos directos van encima (z 40).

## ICONOS NUEVOS, BOTONES COMO ANTES (13 dic 2026, lo último)
- Se probó pasar TODOS los botones a círculos / pastillas grises sin borde (según una imagen del usuario) y
  **el usuario pidió regresar el diseño de los botones como estaba** (bordes, fondos, tarjetas de método de
  pago, Secciones, buscadores…). NO vuelvas a ese estilo de botones.
- **Se quedaron los iconos nuevos** en `ICONS`: `cash` (billete lleno), `card` (tarjeta llena), `transfer` (⇄),
  `barcode`, `search` y `edit` (lápiz), y el bloque `vp-iconos-trazo` que solo engruesa a 2px el trazo de los
  iconos dentro de los botones (no toca fondos, bordes ni formas).
- El "+" de los dibujos `boxEmpty` / `boxOpen` va en círculo VERDE `#16C15B` en celular y AZUL `#1A73E8` en PC/tablet,
  cruz blanca (`.ill-mas-c`, `.ill-mas-x`, en `vp-iconos-trazo`).

## ARRANQUE MÁS RÁPIDO: ANUNCIOS DESPUÉS DE CARGAR (13 dic 2026)
- Las fotos de los anuncios (`promo-*-v/h.webp`, ~450 KB) ya NO se piden desde el primer instante:
  se piden en el `load` (primero ellas en alta, luego el resto de `VP_IMGS` en baja). Antes le
  peleaban la red al código y en celular con internet lento la app abría en ~7 s; ahora ~4.6 s.
  No es por espacio: Supabase usa 51 MB de base y 15 MB de fotos. No regreses la precarga al principio.

## SIN DISEÑO A MEDIAS AL ABRIR + SIN BRINCO EN iPHONE (10 dic 2026, lo último)
- **La app se dibuja UNA vez, al final de la carga**: el ARRANQUE ya no corre donde está; es
  `window.__vpArrancar` y lo llama el último `<script id="vp-arranque-fin">` del body (después de
  vendo-premium.js y vendo-apps.js). Antes se dibujaba a media página y, como al publicar los
  scripts grandes salen a `app/*.js` aparte, el navegador pintaba mientras los bajaba: se veía
  por unos segundos el diseño viejo (sin vp-dock, sin Premium…). Mientras carga, `html.vp-cargando`
  (puesta en el `<head>`, `vp-cargando-pre`) esconde todo menos el splash; respaldo de 8 s. No
  regreses el arranque a media página ni pongas scripts después de `vp-arranque-fin`.
- **Brinco "chico y luego crece" en iPhone/Safari**: era la animación de entrada (`vpEntrada`)
  creando una capa nueva dentro del zoom. Ahora `html.vp-webkit #view{ will-change:opacity }`
  (`vp-webkit-css`, la clase la pone `vp-ios-scroll-pre`): #view tiene su capa desde que abre
  (escondida) y la animación ya no crea ninguna. Opacity, NUNCA transform (cambiaría los fixed).

## ACCESOS DIRECTOS ABAJO (10 dic 2026, lo pidió el usuario)
- En Secciones, **mantener presionada una sección ~0.5 s** (o clic derecho en PC) la pone como
  botón abajo, en medio, entre los cuadritos y la ruedita (`#vpDockPins`, botones `.vp-dock-btn.vp-pin`
  con el icono de la sección). Otra vez presionada (en Secciones o el botón de abajo) se quita.
  Los cuadros que ya son acceso directo llevan una tachuelita (`.vp-app-pin`). Avisos "Acceso
  directo agregado / quitado" y "Ya tienes N…".
- **Celular y PC independientes**: `localStorage` `vp_atajos_<uid>_cel` / `_pc` (solo en ese
  aparato, NO se sube a la nube, no se hereda entre cuentas). **Máx. 4 en celular, 8 en PC.**
  Código en el script `vp-dock` (`vpAtajoToggle`, `pintarAtajos`, se repinta en cada `render`).

## USUARIOS = SECCIÓN (10 dic 2026, lo pidió el usuario) — manda sobre "abre openUsersSheet"
- Ya no es hoja: sección `usuarios` (`EXTRA_VIEWS.usuarios = renderUsuarios`, "Usuarios" en
  `VP_TOPNAMES`), con la entrada de las demás, el "<" de arriba, los cuadritos y la ruedita.
  `openUsersSheet()` sigue existiendo (la llaman agregar/editar usuario, Premium…): cierra lo
  abierto y hace `goTo('usuarios')`. Sin "Listo" ni X. Estilo `.usr-sec` (620px, centrado).

## CAMPANA DE NOTIFICACIONES TAMBIÉN EN CELULAR (9 dic 2026, lo último)
- `#vpBell` se ve en celular junto al usuario (40px, puntito rojo) y abre `#vpNotifPop` como ventanita
  a lo ancho justo debajo de la campana (`vpNotifToggle` pone su `top`). Los renglones `.vp-nt*` ya no son
  solo de PC. `puntito()` corre en PC y celular. Lo pidió el usuario.

## CLIENTES E HISTORIAL EN PC: SIN CONTORNO, CRECEN CON EL MOUSE (9 dic 2026, lo último)
- Con mouse (`vp-hover-css`): los renglones (`#view .sale-row`, también los de Clientes) y los filtros
  `.mdi-tabs` van SIN contorno gris; al pasar el mouse crecen (renglón 1.015 + sombrita, filtro 1.06),
  como los cuadros de Secciones. Lo pidió el usuario. En celular no cambia.

## GANANCIA NEGATIVA CON PROMOCIONES (9 dic 2026, lo último)
- `computeProfit` restaba TODO el `orderDiscount` (descuento + promoción) aunque los productos no tuvieran
  precio de producción: con un 2x1 de papas sin costo salía la ganancia en negativo ("perdí ganancia").
  Ahora el descuento solo se resta en proporción a lo que SÍ tiene costo (`conCosto / base`); si nada
  tiene costo no se resta nada. Los abonos nunca entraron en la ganancia.

## FILTROS "Todos / Con deuda" SIN COLOR (9 dic 2026, lo último)
- Las pastillas `.mdi-tabs` (Clientes: Todos / Con deuda; Existencias: Todos / Por surtir): la elegida
  NO lleva color (ni azul marino, ni azul, ni verde): mismo fondo blanco y borde gris, letra `--ink` y
  solo se ve MÁS GRANDE (14.5px, más relleno). PC y celular. Lo pidió el usuario.

## HORARIO: SOLO SEMANAL Y FESTIVOS (9 dic 2026, lo último) — manda sobre la nota de las 3 pestañas
- Se quitó la pestaña **"Cerrar por fechas"** (y `bizCierreAgregar` / `bizCierreBorrar`; `HRS_TABS` = semana,
  festivos). Los `closures` que ya existían siguen contando hasta que pasan (`bizCierreEn`).
- **Sin cuadros a la derecha**: ni "Tu horario" / "Abierto ahora" (semanal) ni "¿Cómo funciona?" (festivos);
  `.hrs-side` se borró y `.hrs-wrap` es de una columna.
- **Al cambiar de pestaña en Horario** todo el contenido se desliza JUNTO de lado (48px, 340 ms); sin los
  renglones entrando uno por uno (eso sigue solo en Promociones). En `promoInk` (`hrs`).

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

## PROMOCIONES Y CLIENTES (9 dic 2026)
- **Sin "¡Nuevo!"** en la tarjeta de Promo 2x1 y 3x2 (se borró `nuevo` y `.prm-badge`).
- **Crear / editar promoción en PC: solo se desliza la lista de productos** (`.prm-pf .prm-pick-field > .prm-pick`);
  nombre, tipo, fechas, buscador y botones se quedan quietos.
- **Clientes en PC**: el renglón (`.cust-row`) no usa las columnas del Historial: nombre a lo ancho y
  "Al corriente / Debe / A favor" pegado a la DERECHA (antes quedaba a media pantalla).

## FIADO / ABONOS (9 dic 2026, lo último)
- **Sin barra gris abajo en iPhone en TODAS las hojas a pantalla completa del celular**: el fondo oscuro
  (`::before` de `.modal-overlay`) va `display:none` si la hoja no es `.modal-card` ni `.vp-media`.
- **Comprobante del abono** (`openPaymentDetail`): Imprimir, WhatsApp y Listo van PEGADOS abajo
  (`.ticket-actions.cut-actions`, sticky como el corte de caja).
- **"Debe" del abono SIN la tarjeta azul marino**: solo el número grande (`.pay-due.ab-plain`).
- **Los abonos salen en el Historial** (`histAbonos`, `histAbonoMatch`, `renderAbonoRow`): renglón "Abono",
  cliente, fecha, método y monto; al tocarlo abre el comprobante (`openPaymentDetail(id, false, true)`,
  la X y Listo solo cierran). Respetan periodo, búsqueda (cliente) y el filtro de método de pago.

## OPCIONES AVANZADAS DEL PRODUCTO, LIMPIAS (9 dic 2026, lo último) — manda sobre las notas de combo/extras de abajo
- **Sin explicaciones** (lo pidió el usuario): se quitaron los textos de ayuda de Descripción, mayoreo, código,
  existencias y tamaños, y las subtítulos de cada renglón (`pfStockSub`, `pfSizesSub` ya no existen).
- **Sin iconos de 3 cuadritos ni títulos en negritas** ("Combo", "Extras y recomendaciones", "Existencias",
  "Tamaños / presentaciones" se borraron). Pregunta directa con letra `.pf-opt-lbl` (14/600 en `--ink`,
  negrita suave: lo pidió el usuario). La casilla de Extras y los renglones de existencias y tamaño miden
  máx. 440px (no a todo lo ancho).
- **"¿Tu producto es un combo?" con la casilla JUSTO AL LADO** de la pregunta (`.pf-chk-row`).
- **"Agregar extras y recomendaciones" se ve como una casilla** (borde y esquinas de los inputs, `.pm-open`),
  con lo que ya tiene en gris a la derecha ("1 opción · 4 extras", vacío si nada) y la flechita.
- "Llevar el conteo de existencias" y "Vender por tamaño" siguen largos con su apagador (`.pf-opt-row`).

## SIN EJEMPLOS EN LAS CASILLAS (9 dic 2026, lo último)
- **Casillas de LETRAS = el nombre de la casilla en gris** (9 dic, después; lo pidió el usuario): donde iba
  "Ej. …" ahora va lo que es, sin ejemplo: "Nombre del producto", "Descripción", "Nombre de la categoría",
  "Nota", "Proveedor", "Correo electrónico"… (sale de su `<label>`). Nunca ejemplos.
- El usuario pidió quitar TODOS los ejemplos de las casillas en toda la app (PC, celular, Tienda digital,
  Comandas, Apps, escáner IA, robot): nada de "Ej. …", nombres, teléfonos, correos, direcciones, RFC,
  IP ni números de muestra ("0", "0.00", "$0.00"…). Se borró `sizePlaceholder`. Solo quedan los
  `placeholder` que dicen qué hacer: buscadores ("Buscar…"), puntitos del NIP, "ELIMINAR", "Sin límite",
  "18 dígitos", el monto exacto al cobrar y el costo del producto. No agregues ejemplos nuevos.
- **Casillas de NÚMEROS sí llevan su gris** (lo pidió después): dinero = `0.00` (descuento $ de promoción,
  fondo de caja, gastos, precios, +$ de extras…) y cantidades = `0` (existencias, mínimo de mayoreo,
  piezas). Las de LETRAS van sin nada.

## PROMOCIONES EN LA TIENDA DIGITAL + TIPO CON BOLITA (9 dic 2026, lo último)
- **Tipo 2×1 / 3×2 del formulario de promoción**: lo elegido SOLO llena la bolita azul (`.prm-seg-dot`),
  el botón no cambia de contorno ni de fondo. Lo pidió el usuario.
- **Iconitos de promoción en las tarjetas de la Tienda digital** (`vpPromoIcons`, `.vp-promo-ics`):
  arriba a la DERECHA de la foto, en FILA (nunca encimados), máx. 3 y luego "+N". Se publican en cada
  producto (`mdPublicPromos` → `o.promos = [{t, m, s, e}]`; `mesa_promos` está en `MENU_WATCH`) y el
  cliente solo muestra las vigentes hoy. 2×1/3×2 y "Descuento en productos" solo en sus productos;
  "Descuento en todo" en todos; "Descuento en dinero" no lleva iconito (es del pedido). El descuento
  YA se cobra (ver arriba).

## HORARIO DEL NEGOCIO = SECCIÓN CON PESTAÑAS + SIN AVISO AL AGREGAR (9 dic 2026, lo último)
- **En CELULAR el Horario es sencillo** (lo pidió el usuario): sin pestañas; **empieza SIN horario** con un
  CASILLA VERDE "Usar horario" (`.hrs-cel-sw` + `.hrs-chk` `#16C15B`, del lado DERECHO de la pantalla, casilla después del texto, sin "abierto ahora", no fila completa ni interruptor; `hrsCelSw`, `hrsCelOn`): al prenderlo sale el editor semanal + "Guardar horario"; al
  apagarlo se quita el horario. Rama `max-width:699px` de `renderHorario` (`.hrs-cel`). SIGUE siendo sección con
  el "<" de arriba. Festivos y cierres solo se editan en PC (siguen funcionando).
- **"Guardar horario" guarda y manda a Nueva venta, CON el aviso "Horario del negocio guardado"** (PC y celular).
  **Ya no existe "Copiar el horario del lunes…"** (`hrsCopyMonday` se borró; lo quitó el usuario).
- **Horario del negocio ya NO es hoja**: es la sección `horario` (`EXTRA_VIEWS.horario = renderHorario`,
  nombre en `VP_TOPNAMES`), con el "<" de arriba como las demás. `openBusinessHours(tab)` solo hace
  `goTo('horario')`. Pestañas con las MISMAS clases y animación de Promociones (`.prm-tabs`, `.prm-ink`,
  `hrsTabIr` → `promoInk`): **Horario semanal** (el editor de siempre, borrador `bizHrsDraft`),
  **Días festivos** (`HRS_FESTIVOS`, fechas de México calculadas cada año, apagador "cerrado") y
  **Cerrar por fechas** (desde / hasta / motivo; los pasados se quitan solos). PC: contenido |
  explicación a la derecha (`.hrs-wrap`, `.hrs-side`); celular en una columna.
- **Días festivos editables** (lo pidió el usuario): arriba "Agregar un día festivo" (nombre + fecha, se repite
  cada año: `holidayCustom` `[{id, n, md:'MM-DD'}]`) y cada festivo lleva apagador + botecito para quitarlo
  (los de México quitados van en `holidayOff`; "Regresar los que quitaste"). `bizFestivosLista()` junta todo.
- **SOLO se desliza la lista de fechas** (`.hrs-scroll`): en PC la sección mide la pantalla (como Inventario,
  `body[data-section="horario"] .app`), pestañas, formulario y explicación quietos; en celular la lista va
  en su caja con `max-height`.
- Se guarda en el negocio: `holidays` (ids) y `closures` (`[{id, from, to, why}]`). `bizCierreEn(fecha)`
  da el motivo si ese día se cierra: lo usan `hrsStatus` ("Cerrado hoy · Navidad") y `mdClosedNow`
  (la Tienda digital no recibe pedidos). Se publican en `biz` del menú para el cliente.
- **Sin el aviso "Producto agregado al carrito"** (lo quitó el usuario); solo sale "Quedan pocos".
- **"Cobrar" del pedido de PC ya no parpadea al agregar**: se borró la entrada `.sp-card.vp-enter`
  (el total y los botones se desvanecían). No la regreses.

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

## SOLO ANIMACIÓN DE ENTRADA, NUNCA DE SALIDA (9 dic 2026) — YA NO: ver "ANIMACIÓN DE SALIDA" (13 dic)
- **Ninguna pantalla u hoja tiene animación de salida**: `closeModal` y `dmCloseSheet` quitan todo al
  instante (ya no hay copia que se desvanece en `#modal-ghost` / `#dmGhost`). No la regreses.
- **Agregar / editar producto (PC y celular) y Extras y recomendaciones (`#pmFull`) entran IGUAL que
  las secciones**: `@keyframes vpEntraPant` (opacidad + sube 34px, 340 ms, `cubic-bezier(.22,1,.36,1)`),
  todo junto. Se borraron `vpPfIn` / `vpPfUp` / `vpPfOut` (la foto y campos uno tras otro) y la
  transición `.pmf.on`; `pmCerrar` quita la pantalla al instante.
- **iPhone, barra de abajo VERDE en agregar/editar producto:** la entrada (`vpEntraHoja`) va en la
  `.modal-sheet.vp-pf` y termina en `translateY(0)` (nunca `none`), y en `is-swap` también lleva
  `translateY(0)`. Si la animación va en el `.modal-overlay` o termina en `none`, Safari pinta su
  barra con el botón verde de guardar (pasó el 9 dic). No la cambies.
- **iPhone, barra GRIS en agregar/editar producto:** era el fondo oscuro (`::before` de `.modal-overlay`)
  detrás del formulario blanco. Con `.vp-pf` va `display:none`. No lo regreses.
- **Atrás desde Extras regresa al FORMULARIO, nunca a Nueva venta:** `pmCerrar` marca
  `window.__vpPopPropio` antes de su `history.back()`, y el `popstate` de `vp-dock` lo ignora (y también
  si `#pmFull` está abierto). Antes, si en el historial no estaba `{vpSec:1}`, cerraba todo y mandaba a Nueva venta.
- **iPhone, barra de abajo azul en Extras:** el botón "Listo" pegado al borde la pintaba. En celular el
  pie (`.pmf-foot`) deja 24px + safe-area abajo y encima va un cuadro blanco fijo `.pmf-piso`
  (20px + safe-area, dentro del blanco del pie, no tapa el botón). El usuario lo pidió así.
  Además, en celular `.pmf` NO se anima: solo suben `.pmf-top` y `.pmf-grid`. Si la pantalla entera
  sube, el pie y el cuadro blanco vienen 34px abajo y la barra se ve azul un instante al entrar.

## CASILLAS SIN VERDE, COMBO = APAGADOR, PESTAÑAS ANIMADAS (9 dic 2026, lo último)
- **Ninguna casilla para escribir se marca en verde al tocarla**, en ninguna parte (PC, celular,
  bloque `vp-cel-original`, Tienda digital del cliente, escáner IA, mascota, Apps): al enfocar, el
  borde va gris neutro **`#D1D5DB`** y sin brillo (`box-shadow`). Manda sobre la nota vieja de
  "borde VERDE `#16C15B`". El autollenado conserva su fondo blanco (`inset`) pero sin el anillo verde.
- **Combo = una CASILLA** (se marca o desmarca, NO apagador; lo pidió el usuario) "¿Tu producto es un combo?"
  (`#pfComboOn.pm-combo-chk`, cuadrito azul `#1A73E8` con palomita al marcarla; todo el renglón es `<label>`, en `pmFormRowsHTML`). Ya NO
  existe "Arma tu combo" ni su pantalla (se borraron `pmComboAgregarHTML`, `pmComboEdHTML`,
  `pmComboDesc`, `pmComboSig`). Prendido = `p.combo = { on:true }` y sale la etiqueta **"Combo"**
  arribita del nombre (`vpComboTag` / `vpEsCombo`, clase `.vp-combo-tag`): Nueva venta, tarjetas y
  hoja de la Tienda digital (se publica `isCombo`), vista previa de PC y la de Extras.
- **Pestañas Opciones / Extras / Recomendaciones con animación** (`pmModsTabIr`): la pastilla blanca
  se desliza a la nueva y el contenido entra desde el lado hacia donde vas (300 ms). Respeta
  "menos movimiento".
- **Opciones avanzadas del formulario de producto:** al desplegarlas el título de arriba ya NO cambia
  a "Opciones avanzadas" (celular). El botón "Opciones avanzadas" SE QUEDA a la vista en PC y celular
  y sirve para abrir y **recoger** (flechita gira, `.vp-adv-toggle.open`; lo pidió el usuario). **El "<" siempre
  cierra el formulario y regresa a Inventario** (antes en celular regresaba al formulario).

## ARRIBA Y ABAJO SIEMPRE BLANCOS EN CELULAR (9 dic 2026)
- El usuario NO quiere verde ni colores en las barras del navegador (arriba ni abajo), en ninguna
  sección ni celular. `theme-color` SIEMPRE `#FFFFFF` (meta, `setThemeColor`, `dmApplyColor`, manifest).
- iPhone (Safari 26) pinta su barra de abajo con lo que "toca" en el borde de abajo (el botón verde
  "Guardar cambios" la ponía verde). Se probaron franjas ::after, una franja fija encima de todo (tapaba
  los cuadritos y la ruedita), relleno blanco abajo y un piso blanco real (`#vpIosPiso`): **el usuario
  pidió quitar TODAS las franjas y espacios blancos de abajo** (se veían feos). No las regreses. Queda
  `theme-color` blanco; la clase `vp-ios-safari` del `<head>` sigue puesta pero ya no se usa.

## TIENDA DIGITAL DEL CLIENTE: BANNER ARRIBA, ÍNDICE PEGADO Y BUSCADOR APARTE (9 dic 2026)
- `cgRender`: **banner hasta arriba**, luego "CATÁLOGO" (los dos en `#cgHead`, se van con el scroll: así
  "se oculta hacia arriba" sin trabarse) y **debajo el índice** de categorías (`#dmTop.cg-top`, lo ÚNICO
  pegado arriba; `cgStuck` le pone `.is-stuck`: sombrita y en celular deja espacio a la lupa).
  Antes TODO el encabezado (índice + banner + título) iba pegado y tapaba media pantalla.
- **La lupa** (`.cg-srch-btn`) flota fija arriba a la derecha, encima del banner. Abre una **pantalla
  aparte** (`cgSearchOpen` / `cgSearchClose`, `#cgSearchFs`, clases `.cgs-*`): "<", buscador y
  resultados en FILAS (foto, nombre, descripción, precio y "+", o el número en verde si ya está en el
  pedido). Sin escribir muestra todos. La canasta se ve encima. Ya no existe la barra de búsqueda
  dentro del encabezado (`cgToggleSearch` se borró).
- **Animaciones COMO EL POS** (9 dic, lo pidió el usuario): todo entra JUNTO de abajo hacia arriba
  (opacidad + 34px, 340 ms, `cubic-bezier(.22,1,.36,1)`): la tienda al abrir (`dmEnt` en `#dmRoot`),
  el buscador, la hoja del producto (`dmFullIn`, sin piezas una por una) y la cuadrícula al cambiar
  de categoría (`cgAnimGrid` → `vpEntrada`). **NADA en cascada / una por una**: el usuario no lo quiere.
  Al agregar, la tarjeta late y la canasta da un saltito (`dmAddedFx`). Respeta "menos movimiento".
- **El índice NO cambia de alto al pegarse** (eso lo hacía temblar): relleno fijo, se pega en
  `top:env(safe-area-inset-top)` y la zona de la hora la tapa la franja fija `.cg-safe`.
- **iPhone: con el buscador abierto el fondo no se mueve** (`dmFondoQuieto`: fija el body donde iba y
  al cerrar regresa ahí; `overflow:hidden` no basta en Safari).
  Además `cgSearchIos`: la pantalla del buscador sigue a la parte visible (`visualViewport`: con el
  teclado abierto Safari arrastraba toda la vista y el buscador se iba), al empezar a deslizar la lista
  se cierra el teclado, y arrastrar el encabezado o la lista en su tope no mueve nada (escuchas
  `touchmove` no pasivos SOLO en esa pantalla). **El alto del buscador NUNCA se achica** con el teclado (se quedaba
  chico y abajo se veía la tienda) y mientras está abierto `#dmRoot` va `visibility:hidden`.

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

## SECCIONES POR PRIORIDAD (8 dic 2026, lo último) — manda sobre el orden de abajo
- Orden (PC y celular, `ORDEN` en `navBtns` del script `vp-dock` y los `order` de `.bottomnav`):
  **Ventas, Caja, Inventario, Historial / Tienda digital, Clientes, Promociones, Graficas /
  Usuarios, Horario del negocio, (Apps de delivery), Comandas, Stripe**. Comandas y Stripe
  SIEMPRE al final (lo pidió el usuario).
- **Celular: 4 filas de 3** (`repeat(3,…)`, cuadros de 98px, icono 42px, letra 12.5px).
  PC sigue en 3 filas de 4.

## PROMOCIONES, HORARIO Y USUARIOS EN LOS CUADROS (8 dic 2026)
- Secciones ahora son **12: 3 filas de 4** (PC y celular). Al final van **Promociones**
  (`data-view="promos"`), **Horario del negocio** (abre `openBusinessHours`) y **Usuarios**
  (abre `openUsersSheet`), en `.bottomnav` con `order` 11–13. Promociones y Horario llevan
  `.nav-dueno` (solo el dueño; lo filtra `navBtns`). **En Ajustes ya NO van** Horario ni Usuarios.
- **Celular: cuadros más chicos**, 4 por fila (88px de alto, icono 38px, letra 11.5px).
- **Promociones** (`renderPromos`, `EXTRA_VIEWS.promos`, estilos `vp-promos-css`), según la
  referencia del usuario pero con el diseño de VendoPlus: pestañas Crear promociones / Activas /
  Por comenzar / Inactivas (rayita azul `#1A73E8`), tarjetas (2x1 y 3x2, descuento en dinero, en
  todo, en productos) con botón azul "Elige esta promoción" → hoja `openPromoForm`. Se guardan
  en `mesa_promos`. Estado con `promoEstado` (pausada o terminada = inactiva; empieza después de
  hoy = por comenzar). **Todavía NO se aplican solas al cobrar** (falta conectarlas a la venta).
- **Pestañas con animación** (9 dic 2026, `promoTabIr` / `promoInk`): la rayita azul es un
  elemento aparte (`.prm-ink`) que se desliza a la pestaña nueva (320 ms), el contenido entra
  desde el lado hacia donde vas (22px + opacidad, 300 ms) y las tarjetas/renglones suben uno tras
  otro (35 ms entre cada uno). Sin rebote; respeta `prefersLessMotion`.
- **Celular (9 dic 2026):** la fila de pestañas se desliza SOLO de lado (`overflow-y:hidden`,
  `touch-action:pan-x`, rayita con `bottom:0`) y la sección no se mueve de lado
  (`#view:has(.prm){ overflow-x:clip }`). **"Crear promoción" va AZUL `#1A73E8`** también en
  celular (`.modal-sheet.prm-pf .vp-save`; el de producto sigue verde); "Guardar cambios" blanco.
- **Usuarios lleva su propio icono `team`** (3 personitas: una al frente y dos atrás) para no
  confundirse con Clientes (`users`).
- **Casillas de fecha en toda la app**: `input[type=date]{ min-width:0; max-width:100% }` y
  `.two-fields` / `.prm-two` con `minmax(0,1fr)`: en el celular se salían de la pantalla
  (Promociones "Empieza / Termina" e Historial "Otras fechas"). En **iPhone** además se les quita
  la apariencia de Safari (`@supports (-webkit-touch-callout:none)` → `appearance:none; width:100%`):
  Safari ignoraba el ancho y "Termina" se salía de la pantalla.
- **Agregar al carrito en celular, al instante (9 dic 2026):** la barra del carrito ya NO repite su
  "pop" en cada producto (`.cartbar.no-pop` cuando ya estaba a la vista; antes desaparecía y volvía
  a salir y se sentía que tardaba). El vuelo del producto (`vp-fly`) bajó de 640 a 360 ms, con arco
  más bajito, y el saltito de la barra al llegar a 200 ms. No lo vuelvas a hacer lento.
- **Iconos de las tarjetas = los que mandó el usuario** (9 dic 2026), redibujados en vector en
  `promoArt`: etiqueta azul 2x1, dos monedas doradas, tiendita con toldo azul y bolsa café, las
  dos últimas con el sello verde de % (`promoPct`) y rayitas verdes (`promoChispa`). Van SIN el
  círculo azul de fondo (76px en PC, 58px en celular, 50px en las listas).
- **Crear / editar promoción = MISMO DISEÑO QUE AGREGAR / EDITAR PRODUCTO** (9 dic 2026, lo
  último; el usuario rechazó dos diseños propios por "chafones"). `promoFormPaint` arma la hoja con
  las mismas clases del formulario de producto: `vp-pf` (celular: "←" en cuadrito, título grande,
  campos y el botón verde en pastilla "+ | Crear promoción") y en PC además `vp-pf-pc` con
  `.pfpc-left` / `.pfpc-right` / `.pfpc-foot` / `.pfpc-two` (izquierda la tarjeta `.pfpc-card`,
  derecha los campos, abajo Cancelar + "Crear promoción"). La tarjeta de la izquierda
  (`promoPrevHTML`, solo PC) lleva el dibujo de la promo sobre el color de la Tienda digital
  (`mdPalette`), pastilla, nombre, descuento, vigencia y hasta 4 productos con el precio tachado;
  abajo "Así la verán tus clientes en tu Tienda digital." **En celular no hay vista previa.**
  Si cambias el formulario de producto, esto lo sigue solo (comparten CSS).
  Productos: buscador (`promoBuscar`) y lista con rayitas; **al elegir SOLO se llena la bolita
  azul** (`.prm-pick-chk`), el renglón no cambia de contorno ni de fondo.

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

## PERFIL APARTE DE AJUSTES (8 dic 2026)
- El **círculo del usuario de arriba** (`vpChipClick`) abre la nueva sección **Perfil**
  (`currentView = 'profile'`, `renderProfile`, registrada en `EXTRA_VIEWS.profile`, nombre "Perfil"
  en `VP_TOPNAMES`). **Solo se entra con ese botón** (no está en los cuadritos). Ajustes (la ruedita,
  `account`) se quedó igual, con su propio "Editar perfil".
- Perfil: tarjeta con la foto/iniciales, nombre, correo, pastillas (puesto y Premium / Versión
  gratis) y **"Editar perfil"** (abre directo `openEditProfile`); abajo "Tus datos" (nombre, correo,
  teléfono, negocio, puesto, desde cuándo). Empleados: solo sus datos, sin botón, con la nota de
  pedírselo al dueño. Estilos `.vpp-*` junto a `.profile-hero`; en PC dos columnas (foto | datos).

## ANIMACIÓN DE ENTRADA EN TODAS LAS SECCIONES (8 dic 2026, lo último) — manda sobre "sin animación"
- Al cambiar de sección **TODA la pantalla (`#view`) entra junta DE ABAJO HACIA ARRIBA**, fluida y
  medio rápida (`vpEntrada`, 340 ms, `cubic-bezier(.22,1,.36,1)`, sube 34px, sin rebote). Se probó
  en cascada (piezas una por una, de arriba abajo) y **el usuario NO la quiere**: no la regreses.
  Se dispara desde el `render` de `vp-dock` al cambiar `currentView` (siguiente cuadro), no en el
  primer 1.4 s (splash). Stripe (`.stf-page`) también sube (antes entraba de lado). La hoja de
  agregar producto ya trae su propia entrada.
- **La misma en PC, celular e iPhone:** opacidad + `translateY`. En iPhone se probó con `top`
  (para evitar el brinquito) y **se trababa**: el usuario pidió la de PC. Si regresa el brinquito
  en iPhone, avísale antes de cambiarla.
- Respeta "menos movimiento" (`prefersLessMotion`).
- **iPhone, sin destello al recargar:** la clase `vp-ios-scroll` se pone en el `<head>`
  (`vp-ios-scroll-pre`), antes de pintar; si no, se veía un instante lo de atrás bajo las barras.

## REGRESAR A NUEVA VENTA EN CELULAR (8 dic 2026, después) — manda sobre "Sin '<'" de abajo
- **Ya SÍ hay "<" en celular** (`#vpBack`, junto al nombre de la sección): siempre regresa a
  Nueva venta; en Nueva venta no sale.
- **Deslizar a la derecha** también regresa (script `vp-dock`, escuchas `touch*` PASIVOS): 110px
  casi derecho (3× más de lado que de alto) en < 0.7 s; no cuenta en casillas, cosas que se
  deslizan de lado, mapa, gráficas, robot ni con hojas/ventanas abiertas. No lo hagas más sensible.
- **Atrás del celular**: en el navegador, al salir de Nueva venta se apunta `{vpSec:1}` en el
  historial y el `popstate` regresa a Nueva venta; en la app de Android `__vendoBack`
  (vendo-app.js) manda a Nueva venta desde cualquier sección (y cierra Secciones si está abierta).
  La entrada `{vpSec:1}` se apunta AL ENTRAR a Nueva venta (no al salir): así Atrás cae directo a
  Nueva venta y la "foto" del navegador no muestra la pantalla de Secciones. No la cambies.
- **iPhone (Safari, iOS 26): se desliza el BODY, no la página** (clase `vp-ios-scroll` en `<html>`,
  script `vp-dock`; solo celular, fuera de la app nativa, de la PWA y de la página del cliente
  `dm-mode`). Sus barras flotantes de arriba y abajo dejaban ver lo que se desliza y Safari NO deja
  tapar esa zona con nada fijo (se probó franja con `bottom` negativo y con `inset:0`: no sirve).
  Con el body como scroller, detrás de las barras solo queda el fondo blanco. Para no romper nada,
  mientras está la clase `window.scrollTo/scroll/scrollBy`, `scrollY`/`pageYOffset` se redirigen al
  body y su `scroll` se vuelve a mandar a `window` y `document`. Si agregas código de scroll, usa
  esas mismas (no `document.documentElement.scrollTop`). La franja blanca `.app::after` es fija de
  70px + safe-area.
- **Sin el "<" en cuadrito dentro de las secciones** (Estadísticas, Clientes, Caja): se borró
  `subViewBackHTML` y los estilos `.page-back`; ya basta el "<" del encabezado. Los `.cm-back` de
  subpantallas (Comandas, Stripe, usuarios) se quedan. El **"<" de Stripe (finanzas, `.stf-atras`)
  regresa a Nueva venta** (`stFinIrVenta`), y Atrás del navegador ahí también.
- **Nueva venta en celular SIN sombra bajo el encabezado al deslizar** (la de `is-scrolled` en
  `vp-cel-original` excluye `data-section="sale"`): al regresar arriba se veía una sombrita
  encima de las pastillas. Lo pidió el usuario.
- **Botones de abajo en celular más chicos:** 46px, esquinas 14px, icono 22px (lo pidió el usuario).

## CELULAR CON EL ACOMODO DE PC (8 dic 2026, lo último) — manda sobre el menú de abajo
El usuario pidió en Android "el mismo diseño de PC": **ya no hay menú de abajo en celular**
(`.bottomnav{display:none}`). Abajo a la izquierda los **cuadritos** (`#vpDockApps`) y a la
derecha la **ruedita** (`#vpDockGear`, Ajustes); arriba **"VendoPlus | Sección"** (`.vp-topname`,
sin el nombre del usuario al lado, solo su círculo). Sin "<" en el encabezado (se cambia de
sección con los cuadritos). **Secciones a pantalla completa** en cuadros de 3 por fila. **Aire a
los lados** `--cel-side` (22px) en encabezado y pantalla; el título de cada pantalla ya no se
repite adentro. Estilos en `vp-dock-css` (`@media (max-width:699px)`); los colores siguen siendo
los de `vp-cel-original`. En `navBtns()` (script `vp-dock`) el celular decide qué secciones van
(`enCel`: Comandas con `cm-admin`, Stripe con `st-fin-on`, Apps con `vp-apps-on`), en el orden del
HTML; Ventas lleva el carrito en los cuadros. `--nav-h` en celular = alto de los botones + 24
(así el carrito "Ver carrito" y los avisos quedan arriba de ellos). El robot se esconde mientras
está abierta la pantalla de Secciones. PC y tablet no cambiaron.

## CELULAR CON EL DISEÑO DE ANTES (8 dic 2026, más tarde) — manda sobre TODO lo de abajo en celular
El usuario pidió: **en celular, todo como estaba al comienzo** (antes del rediseño gris/azul del 2 dic):
colores (verde VendoPlus y azul marino `#16213E`), **botones de agregar verdes en pastilla** y los
demás más cuadraditos, tarjetas de productos, contornos, sombras, encabezado con la letra del
usuario, menú de abajo… **PC y tablet NO cambian nada** (ni colores). Se quedan COMO ESTÁN en
celular: la **Tienda digital** (sección `menu` y la hoja de cada pedido `.mdi-sheet`) y las
**gráficas** (`#statsCharts`, `#vzFs`, `#vzDet`, `#statsDetail`).
- Todo vive en `<style id="vp-cel-original">` (al final de los estilos del principio del `<body>`,
  justo antes de `<noscript>`), dentro de `@media (max-width:699px)`. Se generó comparando el CSS
  del commit `ce63b61` (el último antes del rediseño) contra el de ahora, regla por regla, con el
  valor viejo; usa `:where(body:not([data-section="menu"]))` para no subir la especificidad y
  `:not(:where(.mdi-sheet …))` para no tocar Tienda digital ni gráficas. Los tokens viejos (`--ink`,
  `--brand`, `--vp-green`, radios…) se ponen en `body:not([data-section="menu"])`, `.topbar` y
  `.bottomnav`; los `--c-*` nuevos se llevan a su equivalente viejo.
- Los dibujos SVG se recolorean con selectores de atributo (`svg [fill="#111827"]` → `#16213E`…).
- **El robot (mascota) va IGUAL que en PC también en celular** (gris oscuro, ojos blancos): el
  usuario lo pidió así. `#vp-mascota` y todo lo de adentro está en el `:not(:where(…))` del bloque,
  para que ni los colores de antes ni el recoloreo de SVG lo toquen.
- "Cerrar" del detalle de venta va `.btn.dark` en celular (blanco en PC).
- **Historial en celular: iconos en negro** (`#16213E`): la lupa del buscador y, en el menú de
  abajo, el icono y el nombre de "Historial" cuando está elegido (ya no verdes). Lo pidió el usuario.
  Y el **iconito de cada venta/corte va como en PC**: cuadrito gris `#F1F3F5` con el dibujo `#111827`
  (antes crema/verde). Devoluciones y cortes descuadrados siguen en rojo.
- **Inventario en celular SIN la barrita verde** a la izquierda de cada producto (`.prod-row`): el
  usuario la quitó. `build` filtra esa regla vieja (`border-left:3px`); no la regreses.
- **Existencias en GRIS en celular** (Inventario y Nueva venta): "30 disponibles", "Quedan 3",
  "Agotado", "N en existencia" (`.stock-badge`, `.pc-flag`, `.pc-stock`) van gris `#F1F3F5` con
  letra `#6B7280`, sin verde, amarillo ni rojo. Los puntitos grises de los dibujos (`fill="#9CA3AF"`)
  ya NO se pintan verdes (se quitó ese recoloreo). Lo pidió el usuario.
- **Celular más minimalista (8 dic 2026):** las tarjetas solo con lo esencial; lo demás se ve al
  tocarlas. Historial: número, fecha y hora y total (se ocultan método de pago/mesa `.sr-mas`,
  cliente y "Cobró" `.sale-row-who` y las etiquetas). Inventario: sin "· producción $" ni
  "· mayoreo" (`.pr-extra`). Nueva venta: sin "N en existencia" (`.pc-stock`; "Quedan N" /
  "Agotado" siguen en la foto). **Sin la rayita verde de los títulos** (`::before` con
  `content:none`, subtítulo sin sangría) y **"Más" (las 3 rayitas) nunca en verde**.
- **Menú de abajo en celular SIN verde al elegir**: la sección elegida (Historial, Inventario,
  Tienda digital…) va con icono y nombre en negro `#16213E` y el icono un poquito más grande
  (`scale(1.06)`). Solo el "+" de Nueva venta sigue verde.
- El **puntito de la lupa** (`illustration('searchEmpty')`, "Sin ventas / Sin resultados") va
  **negro** en celular (`circle.se-dot`), no verde.
- **Las notas de abajo que hablen de celular (grises, azul, monito gris, NIP gris, etc.) ya no
  aplican al celular.** Si el usuario pide un cambio nuevo para celular, hazlo en ese bloque
  (o donde corresponda dentro de `max-width:699px`) y no rompas PC.

## CELULAR COMO PC (8 dic 2026) — manda sobre las notas de abajo
- **Elegir usuario y NIP**: el monito gris (`.up-avatar` `#F1F3F5`) y los puntitos del NIP en gris
  `#9CA3AF` también en celular. Nada de círculo negro con letra.
- **Usuario de arriba en celular**: círculo gris de 40px con el monito (`.av-ico`) o su foto, sin la
  letra y sin el nombre al lado (`.chip-name` oculto en `.topbar`).
- **Stripe ya enlazado abre DIRECTO las finanzas también en celular** (`stAbrir` → `stOpenFinanzas`).
- **Pagos en celular: tocar un pago abre su detalle a PANTALLA COMPLETA** (`stFinPagoFull`, mismo
  HTML que PC). Los estilos `.stpf*` ya no son solo de PC; en celular van en una columna, datos de
  2 en 2 y "Devolver pago" a todo lo ancho pegado abajo. Ya no se devuelve al tocar el renglón.
- **Configurar menú (Tienda digital)**: las palomitas (`.md-check`) van en GRIS, no verdes, y el
  logo de WhatsApp de "Recibir pedidos" (`.md-wa-ico`) va en su verde `#25D366`. PC y celular.
- **Tienda digital más blanca que negra** (PC y celular): al activarla, la opción Sí/No elegida va
  blanca con borde negro fino e icono gris clarito (`.md-yn-opt.active`); el icono de la tarjeta
  de estado (`.md-status-ico.on`) y los círculos de "¡Felicidades!" y "Tu Tienda digital"
  (`.mdx-done-ico.md-ink`) van gris clarito `#F1F3F5` con el dibujo negro; la pastilla "Listo"
  de cada grupo, gris. No los vuelvas a poner negros llenos ni verdes.
- **Historial en PC: renglones con columnas** (`saleRowColsHTML`, `.sale-row-cols`): a la izquierda
  el número (y cliente/etiquetas), luego Fecha y hora, Método de pago, Tipo de servicio, Productos
  (cuántos y cuáles) y Cobró, y el total a la derecha. Así la tarjeta no se ve vacía. En celular y
  tablet las columnas van ocultas y el renglón sigue igual.
- **Verdes de regreso (8 dic 2026):** los botones de las pantallas de acceso (Empezar, Entrar,
  Crear cuenta, Entrar a mi negocio… `.auth-screen .btn.dark`) van VERDES `#16C15B`, en PC y
  celular. En celular el **"+" de abajo va verde siempre** (elegido o no) y las **rayitas de los
  títulos y subtítulos** (`h1.page-title::before`, `.section-title::before`, formulario de
  producto) también verdes. En PC nada de eso cambia (ahí no hay rayitas ni "+").
  "Ya tengo una cuenta" va blanco con borde verde `#16C15B` y letra `#0FA84C` (como el primer
  diseño). Las casillas de correo/contraseña (`.email-input`) al tocarlas marcan el borde
  VERDE `#16C15B` (nunca azul, sin sombra).
  La casilla del NIP (`#userPinInput`) al escribir NO marca ningún contorno (se queda gris).
- **TODAS las casillas para escribir (8 dic 2026), en todas las secciones:** al tocarlas,
  **borde VERDE `#16C15B` y SIN sombra/brillo alrededor** (campos `.field`, buscadores, dinero,
  tamaños, horario, NIP de Comandas, código, escáner IA, mascota…). También se quitó la raya azul
  de `:focus-visible` en inputs y el brillo del autollenado. Excepciones: el NIP de cambiar de
  usuario (sin ningún contorno, lo pidió así) y la página del cliente (`dm`/`dmx`, color de su negocio).
  No vuelvas a poner `box-shadow` de foco en casillas.
- **Sin avisos al entrar (8 dic 2026):** se quitaron los toasts "Bienvenido, … · Turno iniciado"
  (`openShift`/entrar con NIP), "¡Bienvenido de vuelta!" (`finishAuth`) y "Premium activo" (al
  activarse Premium, `vendo-premium.js`). No los regreses. Los textos de "Premium activo" dentro de
  Ajustes y de la pantalla de Premium sí se quedan.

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

## Publicar al instante
El usuario pidió que **todo cambio se publique de inmediato** sin esperar a que lo pida:
al terminar, sube los cambios a `main` (es lo que se publica en vendoplusoficial.com)
y avísale. No hace falta pedir permiso ni abrir pull request.

## Nombre y logo: otra vez "VendoPlus" (2 dic 2026)
El 30 nov la marca visible pasó a "NVO Plus" y **el usuario pidió regresarla a "VendoPlus"**
(así, junto). Se regresó todo lo visible (`APP_NAME`, título, manifest, splash, avisos,
asistente, privacidad / eliminar cuenta / 404) y el logo de la **"V" con "Plus"**, ahora en
**#111827** (el negro azulado del sistema visual). La mascota lleva otra vez la "V" en el pecho.
- Vector en `marca/vendoplus-logo-solo.svg` (viewBox 653×518); el mismo path va incrustado en
  index.html (splash y `ICONS.logo`), 404, privacidad y eliminar-cuenta. Iconos (`icon*.png`,
  `favicon*`, `apple-touch-icon.png`, `og-image.png`, `marca/`) se regeneraron con ese color.
- El letrero de arriba (`.vp-wordmark`) dice "VendoPlus" con la letra normal de la app
  (800, 30px), color `--c-ink`. No le pongas la letra del logo (Pacifico): el usuario la quitó.
- NO se tocó: Supabase (funciones `stripe-negocio` / `vp-suscripcion` todavía dicen "NVO Plus"
  en textos que ve Stripe; el usuario pidió no tocar Supabase), el producto de Stripe
  ("NVO Plus Premium", se cambia en el Dashboard) ni la app de Android (no está aquí).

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

## HECHO: el logo de la app de Android ya es el nuevo (26 nov 2026)
Se cambió el logo viejo (cuadro verde con la bolsita) por el nuevo (fondo blanco +
la "V" azul marino **#01164F**) en toda la app: los 10 mipmaps, el icono adaptativo
(fondo blanco + la V del SVG adaptativo, con `monochrome`), `splash_icon.xml`,
`ic_stat_vendo.xml` (silueta blanca de la V, sin el "Plus": a 24dp no se ve),
`Notifier.java` (`setColor` → #01164F; la luz del LED se quedó verde a propósito,
se ve de lejos), el icono 512 de Play Store y el gráfico destacado 1024×500.
`colors.xml` ganó `vp_navy`.

(El verde #25D366 de `brand` ya no existe en la web: ver "SISTEMA VISUAL".)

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

## Pedidos de la Tienda digital pagados con tarjeta
El pedido se guarda en `menu_orders` desde que el cliente lo manda (hace falta para
poder cobrarlo), pero **al negocio NO le llega hasta que el pago está confirmado**.
La puerta es `mdiEsperaPago(row)`: mira **`charge_status` y `received_at`** de la fila,
nada que mande el cliente. `charge_status` lo pone el servidor y existe solo cuando el
pedido se cobra en línea (si no, queda en nulo). Mientras no sea `'paid'` **y nadie lo
haya recibido**, `mdiFromCloud()` devuelve `null` y `MdiCloud.take()` no lo marca como
recibido. El `received_at` importa porque `mp_arm_order` también pone `'pending'` cuando
el negocio ACEPTA un pedido de tarjeta para mandarle el link de pago: ese ya se vio en
la caja y no se debe esconder.

OJO: antes la puerta miraba `data.stripeCheckout`, la marca que manda el celular del
cliente. Si ese celular traía una versión vieja de la app la marca no llegaba y el
pedido entraba a la caja mientras el cliente seguía escribiendo su tarjeta. No vuelvas
a basar la puerta en algo que mande el cliente.

En cuanto Stripe confirma, el Realtime de `menu_orders` (ahora sí escucha UPDATE, no
solo INSERT) dispara otra revisión y el pedido entra al instante.
Después de pagar, al cliente se le ofrece mandar la **confirmación** por WhatsApp
("Confirmar por WhatsApp"): es opcional, el pedido ya llegó solo.

## Todo en sintonía entre aparatos (CloudLive) — IMPORTANTE
Cada cambio ya se subía a `user_data`, pero los otros aparatos solo lo bajaban al
volver a entrar a la app o al recuperar el foco (y máximo una vez por minuto). Por eso
cambiabas algo de Stripe o del catálogo en la computadora y el celular seguía viejo.

`CloudLive` (al final del script de pedidos, junto al wrapper de `Cloud.flush`) lo
arregla: en cuanto un aparato termina de **subir**, manda un *broadcast* `datos` por el
canal `vendo-datos-<uid>` con **los nombres de las claves** que cambiaron. Los demás
bajan solo esas claves de `user_data` y las aplican.
- Va por broadcast, NO por cambios de tabla, porque **`user_data` no está publicada en
  Realtime** (sí lo están `menu_orders` y las `vp_comandas_*`). Por eso `listenEstado`
  nunca se dispara: es solo un respaldo que se apaga solo. Si algún día se publica
  `user_data`, cuidado con el tamaño: el blob de productos con fotos pasa del límite.
- No pisa nada: lo que se cambió aquí y no se ha subido (`Cloud.dirty`) gana, lo que
  llega igual no se toca, y si alguien está escribiendo en un campo los datos se aplican
  pero no se redibuja la pantalla.
- `LIVE_SKIP` deja fuera lo que ya tiene su propio canal: `mesa_md_incoming`,
  `mesa_md_gone` (MdiCloud) y `mesa_comandas`, `mesa_cm_agotados`, `mesa_parked`
  (el `Sync` de comandas). No las metas aquí: se pelearían.

### Pedidos de la Tienda digital: por qué uno aceptado volvía a salir "por aceptar"
En `user_data` la lista de pedidos se guarda **completa en una sola fila**, así que el
último que sube gana sobre toda la lista. Si aceptabas en el celular y la computadora
subía su copia **después** (con el pedido todavía en "nuevo"), la nube quedaba atrás y
nadie la corregía: el celular ya no cambiaba nada (su copia iba más adelante y `merge()`
solo guardaba y subía cuando `changed`), y la computadora se quedaba para siempre con el
botón Aceptar, que al tocarlo no hacía nada (`mdiConfirm` se sale si el estado ya no es
`'nuevo'`).
Ahora `merge()` también detecta el caso contrario (`subir`): si **este** aparato va más
adelante que la nube, o tiene pedidos que allá no están, vuelve a subir la lista juntada.
Así la nube se pone al día y el otro aparato se entera. No lo quites.
`merge()` además repinta de verdad: la hoja abierta solo se redibuja si **ese** pedido
cambió de etapa en el otro aparato (si no, se le borraría lo que esté escribiendo), y la
lista de atrás siempre con `renderBgKeepModal()`.

## Arranque rápido y sin internet (sw.js)
- `sw.js` es SOLO para cuando no hay internet: con internet todo se pide al servidor como una
  página normal (no meter esperas ni "copia primero" para js/css: eso dejaba versiones viejas
  pegadas y el cocinero veía la pantalla en blanco al recargar).
- La copia solo se sirve si falla la red. Al bajar bien la página se guardan también sus `?v=`.
- Fotos (`img/`) y `vendor/` sí van "copia primero" porque nunca cambian (cambia el `?v=` o el nombre).
- **No cambies `CACHE` en `sw.js`** (`vp-app-v2`): cambiarlo borra la copia del teléfono.
- Al cambiar un .js/.css súbele la versión `?v=` en `index.html`.
- La librería de Supabase está en `vendor/supabase-2.119.0.js` (ya no se baja de jsdelivr).
  Si se cambia de versión, renombra el archivo y actualiza `index.html` y `BASE` en `sw.js`.
- Las fotos ya NO van incrustadas en base64 en `index.html`: viven en `img/` con `?v=`. Al agregar
  una foto: ponla en `img/`, agrégala a `window.VP_IMGS` (index.html) y a `BASE` en `sw.js`.
  Si cambias una foto, súbele la versión `?v=` en los tres lugares. Las letras (VPInter) siguen
  incrustadas a propósito.
- Si una pantalla falla al dibujarse sale un aviso con «Reparar» (`vpRenderError` / `vpReparar`).

## Celular: subsecciones a pantalla completa
- En celular (`max-width:699px`) toda `.modal-sheet` se abre a **pantalla completa**
  (regla junto a `.modal-sheet.modal-card`, al principio del `<head>`), salvo dos casos:
  `.modal-card` (avisos y confirmaciones cortas, siguen siendo tarjeta centrada) y
  **`.vp-media`**, que son las que el usuario quiere como hoja de media pantalla:
  **carrito, Mesas, Escanear, Categorías, Venta libre (`openCustomItem`), Nueva/Editar categoría (`openCategoryForm`), ¿Cerrar sesión? (`confirmLogout`) y la portada de "Escanear productos con IA"**
  (`pantallaInicio` en `vendo-escaner-ia.js`). No las pases a pantalla completa.
  `.vp-media` se pone con `sheetClass` de `openModal` (esa opción ya se pasaba desde
  `vendo-mesas.js` pero `openModal` la ignoraba; ahora sí la aplica).
- Si a una hoja de pantalla completa le sobra espacio, su `.sheet-actions` final
  (Cancelar / Guardar) se va hasta abajo (`margin-top:auto`, la hoja es flex en columna).
  Con contenido largo quedan al final, como siempre. Los hijos llevan `flex-shrink:0`
  (no `flex:none`: eso rompería las pantallas de "listo" que crecen a propósito).
- **YA NO: el "<" ahora va en una barra fija arriba** (16 dic 2026, ver "BARRA BLANCA FIJA" arriba).
- **Texto de la pantalla de atrás asomándose:** era `#md-under`, la copia quieta de la
  Configuración de la Tienda digital que se pinta detrás de sus subsecciones. Se asomaba por
  arriba, así que en celular va `display:none`: la subsección ya tapa toda la pantalla.

## Mapa: quieto hasta que lo toquen
`mdMapMount` deja el mapa SIN movimiento al nacer (dragging, touchZoom,
doubleClickZoom, boxZoom, keyboard, tap apagados) y le pone encima `.md-map-lock`:
un toque lo despierta (`.md-map.is-suelto`) y el botón "Listo" (`.md-map-unlock`) lo
vuelve a dejar quieto. Es para que al deslizar la pantalla el dedo no arrastre el mapa.
Aplica también a los editables: ahí el primer toque despierta y el siguiente pone el
monito. No lo quites.

## Tienda digital: lo que el usuario pidió quitar
- Nada de avisos verdes ni amarillos en el pedido: fuera el de "Se abrirá WhatsApp"
  (portada y confirmación, `dmSendNoteHTML` ya no existe), el del envío
  (`.dm-banner.fee`, el total ya lo incluye) y los textitos de tarjeta
  (`dm-pi-note` de Stripe y de Mercado Pago). Los de "Estamos cerrados" y
  "Pedidos pausados" SE QUEDAN: el cliente los necesita.
- El nombre del cliente es **obligatorio**, pero **sin etiqueta que lo diga**:
  `dmCoNext()` no deja pasar y marca el campo en rojo con `dmCoNeed('dmName', …)`.
- En "Pedidos entrantes", debajo del mapa del cliente hay **Compartir ubicación**
  (`mdiShareLoc`): manda nombre, total, referencia y el link de Google Maps por el
  menú de compartir del celular, o lo copia si no hay.

## Mesas que piden la cuenta: numerito rojo SOLO en la mesita
El aviso va únicamente en el acceso rápido a Mesas de Nueva venta
(`VPMesas.quickButton`): cuando alguna mesa pidió la cuenta, el numerito cuenta ESAS
mesas y se pone rojo (`.vp-floor-count.is-bill`). **El usuario pidió que NO haya numerito
en "Comandas" ni en "Más"**: se probó y se quitó. No lo vuelvas a poner.

Para que el aviso llegue al instante, el `refresh()` del `Sync` de comandas repinta la
pantalla **donde esté cada quien**, no solo Comandas. Antes era
`if (currentView === 'comandas' && myArea()) render();`, así que el dueño o el cajero en
el POS no veían el numerito hasta que la pantalla se redibujaba por otra razón. Ahora
repinta siempre (con `renderBgKeepModal()` si hay una hoja abierta) y solo se salta si
alguien está escribiendo en un campo. No lo vuelvas a limitar a la vista de Comandas.

## El brinquito al cambiar de pantalla (ya arreglado) — NO lo vuelvas a provocar
La app entera va con `zoom:var(--z)` (`.app`, `#modal-layer`, `#modal-ghost`…). En
iPhone, a un elemento al que se le promete una **capa aparte** se le dibuja un instante
en el tamaño SIN zoom y luego salta al bueno: se veía chico y de repente grande, al
entrar y salir de cada sección. Lo que lo provocaba y ya se quitó:
- La animación de entrada de sección (`view-enter` / `viewIn` / `vpViewUp`, y la clase
  que `goTo()` ponía y quitaba). (Hoy sí hay entrada, `vpEntrada`, pero en Safari solo con `clip-path`.)
- `will-change:transform; backface-visibility:hidden` en `.modal-sheet`, `.dm-sheet` y
  `.vp-sheet`. Eran solo pistas de rendimiento y costaban el brinco.
- Los `translate3d` de `vpFsIn/Out`, `vpSheetIn/Out` y `navPeekIn`: ahora son
  `translateY` / `translateX`, se ve igual y no fuerza capa.

Dentro de algo con `zoom` **no uses** `will-change:transform`, `backface-visibility`,
`translateZ(0)` ni `translate3d`. Con `translateY`/`translateX` se ve igual.

## Nombre e iconos: "Tienda digital" (antes "Menú Digital")
El usuario pidió el cambio de nombre en toda la app. Se renombró el texto visible, no
los identificadores: la vista sigue siendo `menu`, las claves `mesa_md_*`, el prefijo
`mdi`/`md` y `origin:'menu'` quedan igual. **Ojo con el género**: "Menú" era masculino y
"Tienda" es femenino, así que es **la** Tienda digital, **de la**, **a la**, y
"está activa / desactivada". Si agregas texto nuevo, cuídalo.
- Icono: el librito `menuBook` ya no existe; ahora es **`tienda`**: una tiendita con el
  **toldo redondeado abajo** (cuatro ondas), cuerpo y puerta. El usuario lo corrigió dos
  veces: primero por el toldo recto y con rayas (se veía cuadrado y apretado) y luego
  porque el toldo quedaba muy alto y se veía "frentona". Déjalo con ondas, sin rayas y
  con el **toldo grande** (de y=3.6 a y=8.6) y **la puerta alta**, casi pegada al toldo:
  lo "frentudo" era la pared entre la puerta y el toldo, no el tamaño del toldo. Se probó
  achicando el toldo y el usuario pidió regresarlo grande.
  Después pidió la **puerta más chica**: ahora es un arco angosto centrado
  (`M10.1 21v-5.1a1.9 1.9 0 0 1 3.8 0V21`). No la vuelvas a hacer ancha.
- La **ruedita** de la portada de la Tienda digital (`mdOpenLinkSheet`) lleva los mismos
  tres botones que la configuración: **Copiar, Abrir y Compartir** (`.md-link-actions`).
  La pantalla de "¡Felicidades!" al activarla sigue con solo Copiar y Compartir.
- `cashbox` dejó de ser una cajita y es una **caja registradora** (papelito, pantalla,
  teclas y cajón con jaladera).
- En Ventas e Historial, el origen "En caja" usa `cashbox` y no `store2`: si no,
  salían dos tienditas juntas. `store2` se queda para los tipos de servicio
  ("En tienda", "Igual que el negocio").

## Tutoriales y la guía de Comandas (letra delgada, nada apretado)
El usuario pidió las dos pantallas así; respétalo.
- **"Pasos para usarlo"** (`stPasos`, dentro de Stripe): la **equis arriba a la derecha**
  (`.stp-x`), la **foto en medio** con el título y el texto centrados debajo, y abajo
  **`<` dots `>`** (`.stp-arrow`, se deshabilitan en los extremos; ya no hay botones
  "Anterior / Siguiente" ni "Listo"). Clases `.stp*`; las viejas `.sth-car*` / `.sth-slide*`
  se borraron.
- **Guía de Comandas** (el botón `?`): es **una sola lista** con los cinco apartados
  (Antes de empezar, Mesero, Cocinero, Caja, Consejos), uno debajo del otro. Se probó
  partirla en una portada con tres botones por rol y **el usuario pidió regresarla**:
  déjala como lista.
- **Letra de la guía**: 15.5 px, peso 400 para el texto y 600 para los títulos (nunca
  800), color `--ink` normal (no gris pálido) y `line-height` 1.6. Así se entiende bien
  sin cansar. Lo mismo para los pasos del tutorial.

## Diseño: cambiar, no encimar
- Cuando el usuario pida cambiar un diseño, **edita o borra la regla original**; no agregues
  otro bloque `<style>` "encima" que la tape. Si pide quitar algo, quítalo de verdad
  (HTML, CSS y JS que ya no se usen).
- Todos los `<style>` de `index.html` van en el `<head>` o al principio del `<body>`
  (nunca al final): si van al final, al cargar se ve un instante el diseño anterior.

## Publicación comprimida (.github/workflows/publicar.yml)
- Al subir a `main`, GitHub Actions corre `.github/minificar.js` y publica una copia
  comprimida (sin comentarios ni espacios). El código en `main` se queda legible: edita ahí.
- La compresión NO cambia nombres de funciones/variables ni valores de CSS (solo espacios
  y comentarios), así que los `onclick="..."` y `eval(nombre)` siguen funcionando.
- Para que aplique, en GitHub: Settings → Pages → Source = "GitHub Actions" (una sola vez).
- **Carga rápida (30 nov 2026):** al publicar, los `<script>` GRANDES de index.html (más de 8 KB
  ya comprimidos) salen a `app/<huella>.js?v=<huella>` (la huella es del contenido). En `main`
  siguen dentro de index.html: edita ahí como siempre. Así el index publicado baja de ~500 KB a
  ~220 KB (gzip) y en cada recarga el celular toma ese código de su copia, ya compilado.
  `sw.js` sirve `/app/` "copia primero" (nunca cambian: si cambia el código, cambia el nombre) y
  borra los `app/` viejos que la página ya no pide. No metas en esos scripts cosas que dependan
  de estar en línea (`document.currentScript`, `document.write`): los chiquitos con
  `document.write` (`vp-native-loader*`) se quedan dentro porque pesan menos de 8 KB.
- `Cloud.hydrate()` no vuelve a guardar las claves que llegan iguales a las del aparato, y
  `hydrateSoon()` solo redibuja si algo cambió (`Cloud._cambiaron`).

## Cierre de caja y botones blancos (30 nov 2026)
- En "Caja cerrada" (`openCutDetail`), Imprimir, WhatsApp y "Abrir la caja de hoy"
  van **pegados abajo** en celular (`.cut-actions`, sticky). El ticket y el aviso de
  "¡La caja cuadró!" se quedan igual arriba.
- Botones que no son de "agregar" van **blancos** con `.btn.white`: Tomar foto (escáner IA),
  "Ver ventas anteriores / Ver todas las fechas" (Historial) y "Ver estas fechas".
- El dibujo de la pantalla vacía de **Caja** en Comandas (`img/vacio-caja.webp?v=3`)
  ya es gris con fondo blanco: al usuario no le gustó en verde.
- **Todos los botones de "Guardar" son blancos** (`.btn.white`). Si el mismo botón dice
  "Agregar…" / "Crear…" cuando es nuevo, va verde en ese caso y blanco al editar
  (p. ej. `btn ${editing ? 'white' : 'primary'}`). Botones nuevos de guardar: blancos.
- **Lo seleccionado va en VERDE, como siempre** (opciones como "Igual que el negocio",
  método de pago, filtros, categorías, listas, menú de abajo y de las tres rayitas, "Todo /
  En caja / Tienda digital"). Se probó pasarlo todo a gris claro y el usuario pidió
  regresarlo **todo**. No vuelvas a poner gris lo seleccionado.
- **WhatsApp del negocio** (`mdOpenWhatsappForm`): "Guardar número" va abajo
  (`.sheet-actions`) y el número solo acepta los dígitos del país (México: 10) con
  `mdWaLimit()`; si pegan "+52 …" le quita la lada.
- **Caja y corte, caja ABIERTA** (`.cash-hero.open`): el usuario la pidió **parecida (no
  idéntica) a la de caja cerrada** (`.cash-hero.off`): tarjeta blanca en renglón con el
  icono gris a la izquierda, "Caja abierta" (sin puntito: el usuario lo quitó), el monto
  grande en negro, "Desde … · fondo …" y el botón del reloj (historial) a la derecha. Abajo,
  en dos columnas: Corte (blanco) y Cerrar caja (**verde**, no marino). El viejo `.cc2-*` (tarjeta centrada
  gigante) se borró.
- **Nueva categoría**: el color que sale de inicio es **crema `#EFDDB8`**, no verde.

## Cerrar sesión y entrar: nunca esperar a internet sin límite
Antes, si el internet se atoraba, la pantalla de acceso "se quedaba pegada" hasta recargar:
`cloudBusy` deja `authBusy = true` mientras habla con Supabase, y si la llamada nunca
contestaba ningún botón volvía a responder. Lo mismo al cerrar sesión (`Cloud.flush()` y
`signOut` sin tope). Ahora todo va con `conLimiteCloud`: `cloudBusy` 30 s, el `flush` de
cerrar sesión 10 s (si no alcanza, sale el aviso de "No se pudo guardar en internet" y lo
pendiente se vuelve a apuntar) y `salirDeSupabase` 6 s. No quites esos topes.

## Las listas que "se levantaban" al cambiar de sección (ya arreglado)
Al entrar a Inventarios la lista se recorría hacia arriba, y en Nueva venta las tarjetas
crecían de golpe. Era `content-visibility:auto` + `contain-intrinsic-size` en `.prod-row`,
`.sale-row` (index.html) y `.product-card` (vendo-escaner-ia.js): la primera vez se pintan
con el alto "de mentira" y un instante después con el real. Se quitó. **No lo vuelvas a
poner en filas o tarjetas que se ven al entrar a una sección.** (`.dm-card` sigue igual.)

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

## Cambiar de cuenta en el mismo aparato: no se hereda NADA (30 nov 2026)
El usuario vio que al entrar con otra cuenta seguían su gráfica en línea y su pantalla de
Comandas. Lo de `localStorage` "mesa_*" ya se borraba (`Cloud.wipeLocal`), pero:
- **El tipo de gráfica** era `vp_vz_tipo` (de todo el aparato). Ahora es `mesa_vz_tipo`
  (`VZ_TIPO_KEY`): es de cada cuenta, se sube a su nube y se borra al salir.
- **Lo que vive en memoria** se quedaba. `vpResetCuenta()` (la llama `Cloud.wipeLocal`, o
  sea al cerrar sesión y al entrar con otra cuenta) olvida: **el saldo y pagos de Stripe**
  (`stFin.data`, antes la siguiente cuenta los veía un instante), la pantalla de Stripe,
  lo elegido en Estadísticas, la gráfica/Detalles abiertos y Comandas (`VPComandas.reset`:
  pantalla, canal en vivo y pendientes). También borra `vendo_last_cat`,
  `vendo_ia_cache` y `cm_sync_state2`.
- Si agregas algo que sea de la cuenta: usa clave `mesa_…`, y si lo guardas en una variable,
  límpialo en `vpResetCuenta()`.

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

## Títulos: rayita de color SOLO en celular/tablet, en PC sin ella (1 dic 2026)
El usuario pidió quitar la rayita verde de los títulos (`h1.page-title`, `.section-title`,
`.vp-pf .sheet-header h2`) y luego pidió **regresarla en Android**. Quedó: las reglas
originales siguen igual (celular y tablet la ven) y en PC (`min-width:1100px`, bloque
"PC: títulos sin la rayita de color") se esconde con `content:none` y `p.page-sub` va sin
el margen de 17px. La de `.dm-title` (página del cliente) no se tocó.

## De aquí en adelante: SOLO PC (1 dic 2026)
El usuario pidió que **todas las modificaciones nuevas sean solo para las pantallas de PC**
(`@media (min-width:1100px)` o `matchMedia` de PC). No cambies celular/Android ni tablet
a menos que lo pida explícitamente. (Los cambios de caja de antes de esto —quitar el aviso
rojo de Caja y corte— sí aplica también en celular, porque lo pidió así.)

## Caja abierta de otro día: SIN el aviso rojo (1 dic 2026)
El usuario pidió quitar (PC y celular) el aviso rojo "Esta caja es de ayer · Para vender hoy,
haz su corte y abre la caja de hoy" de Caja y corte. "Cerrar caja" sigue haciendo el corte de
la caja vieja (`cashCloseOld`) y al intentar vender sigue saliendo lo de hacer el corte. No
regreses el aviso.

## Aviso de caja pendiente en Nueva venta: el diseño ORIGINAL (1 dic 2026)
Se probó un estilo "más sobrio" (caja registradora en círculo gris con relojito, botón de
esquinas de 10px, "Corte de caja pendiente") y **el usuario pidió regresar el antiguo** en
celular y PC: la caja con candado (`cashLockedSVG`), "Tienes un cierre de caja pendiente" y
el botón verde en pastilla "Hacer el corte". No lo vuelvas a cambiar.

## Cerrar caja: tarjeta blanca, botón azul marino (1 dic 2026)
PC y celular. En la hoja "Cerrar caja" (`openCashCut('Z')`), la tarjeta "Debe haber en
efectivo" (`.pay-due.cc-due`) va **blanca con borde gris**. El botón "Cerrar caja" se probó
gris clarito y **el usuario pidió regresarlo a azul marino** (`.btn.dark`). No lo cambies.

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

## PC: botón verde "Agregar" de Inventarios sin sombra (1 dic 2026)
Solo PC: `.fab-row .btn.primary{ box-shadow:none; }` (el verde de arriba junto a Categorías
y Escanear). No le regreses la sombra verde.

## Barra lateral cerrada (PC): el "+" de Nueva venta no desaparece al pasar el mouse (1 dic 2026)
Estando en Nueva venta (`.active`), la regla de PC `.navbtn[data-view="sale"].active:hover`
pintaba la letra verde oscuro sobre el fondo verde oscuro de `body.nav-hidden` y el "+" se
borraba con el mouse encima. En `nav-rail-css` va `color:#fff !important` para `:hover` y
`.active:hover`. No lo quites.

## Tienda digital · Pedidos entrantes: minimalista (1 dic 2026, PC y celular)
El usuario la pidió "profesional pero más que nada minimalista", como el gestor de pedidos de
otros POS, **sin agregar botones** (solo diseño):
- Encabezado de la lista (`.mdi-title`): "Pedidos entrantes" + "N nuevos" (pastilla ámbar
  suave) y **"Todos N" a la derecha en la misma fila** (`.mdi-todos-btn`, botón de texto
  discreto), con una rayita fina abajo. Ya NO es la pastilla flotante de abajo a la derecha.
- Sin pedidos en la pantalla principal (`.mdi-empty.mdi-empty-main`): sin recuadro; un
  **dibujo de dos tickets apilados en grises con una bolsita** (`mdiEmptyArt()`), "Sin pedidos
  por ahora" 17/600 y una línea 14/400, **centrado a lo alto en el espacio libre**.
  El alto lo mide `mdiEmptyFit()` (como `cashStaleFit`): lo que queda libre y **nunca más
  que la pantalla**. Antes era un `min-height:calc(100dvh - 330px)` fijo y en muchas
  pantallas la página quedaba más alta y "el scroll no funcionaba bien". No regreses el alto fijo.
  **En celular NO se mide** (va con `padding:72px` fijo) y en PC solo se vuelve a medir si
  cambia el ANCHO: en Android, al deslizar, la barra del navegador cambia el alto de la
  pantalla, y volver a medir en cada `resize` hacía que la pantalla **temblara** al deslizar. (El usuario
  pidió más diseño que el iconito en círculo.) El vacío de "Pedidos de hoy" sigue con el
  iconito en círculo gris.
- Tarjetas (`.mdi-card`): borde fino `#ECEEF2`, esquinas 12px, sin sombra y **sin rayita de
  color a la izquierda**; folio con la letra normal, nombre 15/600, productos 13/400, total
  16/700. El estado lo dice la pastilla (Nuevo ámbar, Por cobrar verde).
- La ruedita (`.mdx-gear`) 42px, esquinas 10px, borde fino.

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

## Estadísticas: "<" en Android y gráfica grande en PC con la explicación a la derecha (1 dic 2026)
- **Android:** `renderStats` ahora lleva `subViewBackHTML()` **hasta arriba, ENCIMA de la gráfica** (antes del `#statsCharts`; el usuario lo pidió ahí) (el mismo cuadrito "<"
  de Clientes y Caja; en PC/tablet va oculto). En la gráfica grande (`#vzFs`) y en Detalles
  (`#vzDet`), en celular el "<" (`.vz-fs-back`) va **solo en su renglón arriba del título**,
  40px y esquinas 12px, como las demás secciones.
- **PC** (`#vzFs`): ocupa toda la pantalla. **A la izquierda la gráfica** (`.vz-fs-main`, máx.
  860px, sin estirarse) con Días/Semanas/Meses, el monto y el cambio de tipo; **a la derecha**
  (`vzFsSideHTML`, `.vz-fs-side`, con su propio scroll) una tabla "Ventas por día/semana/mes":
  cada renglón es una barrita (cuadrito del mismo color que la barra, o el color de la rebanada
  en Pastel), con **Pedidos, Vendido y Ganancia** (la ganancia solo si `verGanancias`, con
  `computeProfit`), y al final el **Total**. Tocar un renglón elige esa barrita (`vzFsSel`).
  En celular `.vz-fs-side` va oculto.
- **PC, más acomodo (lo pidió después):** el total del periodo ("$1,550.00 en 7 días") ya no va
  arriba en la esquina: va **en la misma fila que Días / Semanas / Meses**, a la derecha
  (`.vz-fs-segrow`, `.vz-fs-total.vz-fs-total-pc`; en celular oculto y queda el de arriba). La
  **Línea** en PC se dibuja ancha (`vzLineHTML(rows, sel, false, { W:760, H:440 })`) para llenar
  el cuadro; antes era 360×420 y quedaba angosta en medio.
- **PC, gráficas coherentes (el usuario se quejó de "una chiquita y otra grande"):**
  `vzLineFit()` vuelve a dibujar la **Línea al tamaño exacto de su cuadro (1 a 1)**, en el
  banner (`#vzMini`) y en la pantalla grande (`.vz-fs-chart`), después de cada `render` de
  Estadísticas, de `vzFsPaint`, al cerrar la grande y si cambia el ancho de la ventana. Así
  llena el mismo espacio que las Barras y las letras miden igual (12px). En el banner los
  puntos caen al centro de cada columna, igual que las barras. Guarda lo último dibujado en
  `vzLineLast`. Solo PC; en celular la línea queda como estaba.

## Portada "Activa tu Tienda digital" en PC (1 dic 2026)
Solo PC (bloque junto a `.md-intro .md-intro-go`). A **todo lo ancho en cualquier pantalla**
(sin el `max-width` de `.sth`, `#view` ni la `.topbar` mientras se ve la portada, con `:has(.md-intro)`):
foto a la izquierda **siempre llena** (`object-fit:cover`, sin franjas grises), texto a la
derecha con aire (`clamp`), y el botón **"Activar Tienda digital" de tamaño normal** (46px,
ancho automático, esquinas 8px, sin sombra). **El usuario NO quiere el botón verde enorme.**
La portada **"Conecta tu cuenta de Stripe"** (también `.sth-connect`) lleva el MISMO acomodo en PC, con su botón morado de tamaño normal (lo pidió después).

## Comandas en PC: áreas a la izquierda + "Tu equipo" a la derecha, SIN scroll (1 dic 2026)
Solo PC (bloque al final de `vendo-comandas.css`, antes de "Sin Premium"). Sin el `max-width`
de la página (`#view` y `.topbar` con `:has(.cm-areas)` / `:has(.cm-head)`):
- **Pantalla de Comandas:** las 3 áreas (Caja, Mesero, Cocinero) a la **IZQUIERDA** y la foto
  **llega hasta abajo sin que la página se deslice**: mide `--cm-h` (fitCm, en PC `data-max`
  1000) y si la tarjeta queda angosta se recortan un poco los lados (`cover`, la persona y su
  aparato al centro). Se probó estirarlas a todo lo ancho y el usuario no lo quiso.
- A la **DERECHA** (`ladoHTML()`, `.cm-side`, mín. 440px, oculto en celular/tablet) **solo "Tu
  equipo"**: pastilla Comandas activas/desactivadas, total, y un renglón por área con el
  nombre del área a la izquierda y **las personas hacia la derecha** (chips que se acomodan a la
  derecha al agregar más). El panel mide lo mismo que las fotos (`position:absolute` adentro)
  y NO hace más alta la página; si hay mucha gente se desliza por dentro.
  **"Cómo funciona" se quitó** (lo pidió el usuario). OJO: no uses `.cm-steps` en este panel:
  es la clase de los pasos de un pedido.
- **Dentro de un área:** título a la izquierda y **"Agregar" a la derecha en la misma fila,
  tamaño normal** (44px, esquinas 8px, sin sombra; NO la pastilla verde grande), y la lista
  de personas a todo lo ancho, sin sombra.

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

## Deslizar y cambiar de pantalla más fluido (2 dic 2026, PC y celular)
El usuario pidió "todos los scroll y todas las pantallas fluidas". Se midió con Chrome (CPU
4× más lenta, 120 productos) y se quitó lo que trababa, sin cambiar nada de cómo se ve:
- **La mascota** (`vendo-mascota.js`): los puntitos de "pensando" (`.vp-puntos circle`)
  se animaban SIEMPRE aunque estuvieran escondidos, y cada cuadro obligaba a recalcular la
  página. Ahora solo se animan con `data-gesto="pensando"`. Además, mientras algo se desliza
  el personaje lleva `.vp-quieta` (pausa todas sus animaciones; 200 ms después de soltar
  siguen). En Inventarios con PC pasó de ~25 a ~55 cuadros por segundo. No le pongas
  animaciones infinitas que corran escondidas.
- **Ojos del robot blancos** (`VERDE_CLARO = '#FFFFFF'` en `vendo-mascota.js`): el barrido de
  colores los dejó grafito sobre la pantalla oscura y no se veían. No los vuelvas a oscurecer.
- **Fotos chicas** (`vpThumb` / `vpBlobUrl`): las de menos de 40 000 caracteres ya no van
  como `data:` dentro del HTML, sino como dirección corta `blob:` (guardada en `vpThumbs`).
  Nueva venta se abre ~30 % más rápido. `vpThumb` es solo para `<img src>` en pantalla.
- **Anuncio de Premium** (`promoListo` en `vendo-premium.js`): la búsqueda en toda la página
  (`querySelector`, cada 100 ms) va al final, después de las revisiones baratas.
- **Miniaturas guardadas en el aparato (2 dic 2026, después):** las miniaturas de las fotos de
  productos ya no se rehacen en cada carga: se guardan en IndexedDB (`vp-miniaturas`, `VPThumbDB`,
  llave `vpThumbKey` = huella de la foto, máximo 800) y se empiezan a leer en un script chiquito del
  `<head>` (`VP_THUMB_PRE`, con `getAll`), así la primera pantalla ya sale con ellas. Medido con 20
  fotos: el HTML de Nueva venta bajó de ~1 MB a ~22 KB y cambiar de sección ~40 % más rápido.
  Se hacen con `createImageBitmap` (fuera del hilo principal) y varias por turno libre. Se borran
  en `vpResetCuenta()` (no se heredan entre cuentas).
- **Fotos de la nube también (2 dic 2026, después):** en otros aparatos el producto trae la
  dirección https de Supabase Storage (`Cloud.up`, bucket `fotos`), no la foto. `vpThumb` también
  les hace miniatura (`vpEsFotoNube`, llave `u:<url>`) y la guarda en `vp-miniaturas`. Además `sw.js`
  guarda esas fotos en su propia caja `vp-fotos-v1` (copia primero, con CORS): se ven sin internet
  en celular, tablet y PC. Al cerrar sesión se borra esa caja.
- **Android "las fotos aparecían cargando" al cambiar de sección:** las miniaturas que ya están en
  memoria (`blob:`) se pintan con la pantalla (`vpImgA` → `loading="eager" decoding="sync"`), y en
  Nueva venta las primeras 10 en celular/tablet (16 en PC).
- **Precarga de imágenes:** en celular ya no se bajan de antemano las `-pc` ni las `-h`; en
  PC/tablet, las `-cel`. Se piden solas si llegan a hacer falta.
- **Cambio de sección en PC:** fundido de 170 ms (solo opacidad, `vpViewFade` en `goTo`), solo
  con mouse y **nunca en Safari** (el brinquito). En celular las secciones siguen sin animación.
