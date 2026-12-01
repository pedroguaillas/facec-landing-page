Vas a actualizar la landing de FACEC (facec.ec), una plataforma ecuatoriana de facturación electrónica y finanzas para emprendedores. Los cambios salen a producción el 1 de diciembre de 2026.

Antes de editar, explora el repositorio: identifica el framework, dónde están las secciones (hero, finanzas, comprobantes, características, precios, contadores, FAQ, footer) y cómo se hace el build. Trabaja en una rama nueva llamada `web-diciembre`. No hagas push a main ni despliegues; al final deja todo listo para que yo lo revise.

Cambia solo lo que se pide abajo. No toques precios, enlaces ni textos que no se mencionen.

## 1. Insignia del SRI

- Reemplaza la insignia "Autorizado por el SRI" por **"Registrado en el catastro de proveedores del SRI"**.
- Busca en todo el sitio (incluida la meta description y la sección de comprobantes) cualquier texto que diga que el *software* o *FACEC* está "autorizado por el SRI". El SRI autoriza los comprobantes, no el sistema. Reescríbelo como "comprobantes autorizados en línea por el SRI" o usa la frase del catastro, según el contexto.
- El subtítulo del hero ("Emite tus comprobantes electrónicos autorizados por el SRI…") ya es correcto: déjalo.

## 2. Contadores ("Números reales")

Hoy se ven como "0 +" si el JavaScript no corre o la página carga lento. Corrígelo así:

- Los valores finales deben estar escritos directamente en el HTML: **+1.200** clientes, **+400.000** comprobantes emitidos y **100%** en la nube y fácil de usar.
- La animación de conteo queda solo como mejora: arranca cuando el bloque entra en pantalla (IntersectionObserver) y no se ejecuta si el usuario tiene `prefers-reduced-motion: reduce`.
- Usa el formato ecuatoriano con punto de miles: 1.200 y 400.000.

## 3. Precios: calculadora interactiva (solo planes anuales)

**Elimina todos los planes mensuales** (Básico $5/mes, Medium $10/mes, Pro $15/mes e Ilimitado $20/mes) y también los bloques "Plan anual" y "Sistema + Firma" actuales, con su etiqueta "Ahorra 30%". Desde ahora solo hay planes anuales.

Hay **dos planes**, **Plan Facturación** y **Plan Financiero**, con 5 niveles según los comprobantes al año. Cada nivel se vende **sin firma** o **con firma electrónica de 1 año**. Todos los precios son anuales y con **IVA incluido**.

### Datos (guárdalos en un solo archivo de configuración, p. ej. `pricing.json` o una constante, nunca repartidos en el HTML)

| Nivel | Comprobantes al año | Referencia | Facturación sin firma | Facturación con firma | Financiero sin firma | Financiero con firma |
|---|---|---|---|---|---|---|
| 1 | 175 | ~15 al mes | 20 | 35 | 40 | 50 |
| 2 | 300 | ~25 al mes | 30 | 45 | 60 | 70 |
| 3 | 600 | ~50 al mes | 45 | 60 | 90 | 100 |
| 4 | 1.200 | ~100 al mes | 60 | 75 | 120 | 130 |
| 5 | Ilimitado | sin límite | 80 | 95 | 160 | 170 |

Extra en cualquier nivel con límite: **paquete de 100 comprobantes adicionales por $5**.

### Experiencia: el cliente descubre su plan jugando

Titula la sección **"¿Cuánto te cuesta facturar?"**, con el subtítulo "Mueve la barra y descubre tu plan ideal y cuánto pagas por cada comprobante."

1. **Pregunta principal con barra deslizante.** "¿Cuántos comprobantes emites al mes?"
   - Hazla con un `<input type="range">` de 5 a 300 (paso 5), con su `<label>`, un `aria-valuetext` como "50 comprobantes al mes" y un campo numérico al lado para escribir el valor exacto.
   - El valor inicial es 25. Si mueve la barra al tope, muestra "300 o más".
   - Debajo, en pequeño: "Facturas, notas de crédito y retenciones cuentan como comprobantes."
2. **Interruptor de firma.** "Sin firma" / "Con firma electrónica (1 año)", hecho con radio buttons y su label.
3. **Nivel recomendado automático.**
   - Calcula `anual = mensual × 12` y elige el nivel más pequeño que lo cubre (más de 1.200 al año = Ilimitado).
   - Muéstralo como una fila de 5 chips (175 · 300 · 600 · 1.200 · Ilimitado). El chip recomendado lleva la etiqueta "Tu plan ideal". El cliente también puede tocar otro chip a mano.
4. **Dos tarjetas lado a lado** (apiladas en móvil) con el nivel elegido:
   - **Plan Facturación:** "Cumple con el SRI y factura en segundos".
   - **Plan Financiero:** etiqueta "Recomendado", borde dorado y "Factura, cobra y controla tus finanzas".
   - En cada una, el precio grande ("$60 /año") y debajo "IVA incluido · equivale a $5,00 al mes".
   - **El dato estrella, muy visible:** "Te sale a **$0,10 por comprobante**". Se calcula como precio anual ÷ (comprobantes al mes × 12) según lo que el cliente indicó, así refleja SU uso real (también en Ilimitado). Usa 2 decimales, o 3 si es menor a $0,01.
   - Características:
     - **Plan Facturación:** todos los comprobantes electrónicos (facturas, notas de crédito, retenciones, guías de remisión, liquidaciones de compra, reembolsos, proformas, notas de venta), carga masiva desde Excel, impresoras térmicas, envío automático por email, varias sucursales y puntos de emisión, reportes en Excel y PDF.
     - **Plan Financiero:** "Todo lo del Plan Facturación, más:" ventas y compras a crédito con abonos, anticipos, cuentas por cobrar y por pagar, cajas y bancos, ingresos y gastos clasificados, control de inventario, el panel "Salud de tu negocio" y la calculadora de fechas tributarias.
     - Si está activado "Con firma", en ambas aparece "Firma electrónica de 1 año incluida".
   - Botones:
     - Principal: "Prueba gratis 1 mes" (al registro de app.facec.ec).
     - Secundario: "Comprar por WhatsApp", a `https://wa.me/593959649714` con un mensaje prellenado, p. ej.: "Hola, quiero el Plan Financiero de 600 comprobantes al año con firma ($100)".
5. **Frase de venta del Financiero**, entre o debajo de las tarjetas, calculada en vivo:
   - "Por solo **$X más al año** (**$Y al mes**) pasas de facturar a controlar tus finanzas."
   - Si la firma está activada, añade: "Y en el Plan Financiero la firma te cuesta $5 menos."
6. **Gráfico "Mientras más facturas, menos pagas por comprobante".**
   - Barras horizontales con el costo por comprobante de cada nivel con límite, calculado con su capacidad completa (precio ÷ comprobantes del nivel), para el plan y la opción de firma seleccionados.
   - Resalta la barra del nivel elegido. Para Ilimitado, muestra en texto "Sin límite: mientras más emites, más barato te sale".
   - Hazlo con HTML/CSS (divs con ancho en %). Nada de librerías de gráficos.
7. **Ayuda honesta con el paquete extra.**
   - Si el uso anual del cliente supera un nivel por poco, compara el nivel siguiente con el nivel actual + paquetes de 100 extra ($5 cada uno, redondeando hacia arriba).
   - Si el paquete sale más barato, muestra el aviso: "Tip: te conviene el plan de 300 + 1 paquete extra ($35) en lugar del plan de 600 ($45)".
8. **Animaciones:**
   - Los precios y el costo por comprobante cambian con una transición de conteo corta (≈300 ms).
   - Las barras crecen con una transición suave y el chip recomendado tiene un pequeño realce al cambiar.
   - Todo se desactiva con `prefers-reduced-motion: reduce`.
   - Anuncia los cambios de precio en un contenedor con `aria-live="polite"`.
9. **Sin JavaScript:** el HTML inicial debe mostrar el estado por defecto ya calculado (25 al mes, nivel de 300, sin firma). Añade además una tabla simple con los 5 niveles y los 4 precios dentro de un `<details>` llamado "Ver todos los precios", visible y útil aunque no cargue el JS.
10. Debajo de todo: "Todos los planes son anuales e incluyen IVA. Prueba gratis 1 mes, una por RUC."

No nombres a otras empresas ni pongas precios de la competencia en la página.

Otros puntos:
- La prueba gratuita es **"Prueba gratis 1 mes"** (una por RUC). Revisa que ningún texto del sitio diga "cuenta gratis", "gratis para siempre" o mencione planes mensuales ("/mes" como precio), incluidos el FAQ y la meta description.

## 4. Inventario

FACEC tiene un módulo de inventario, pero la web no lo menciona. Agrégalo como una tarjeta más en la sección de finanzas o de características, con el mismo estilo de las demás:

- Título: **Control de inventario**
- Texto: "Conoce tu stock en tiempo real: entradas, salidas y existencias de tus productos, conectado a tus ventas."

## 5. Testimonios (sección nueva)

Crea una sección "Lo que dicen nuestros clientes" entre la sección de finanzas y la de precios. Que sean 3 tarjetas, con avatar de iniciales (sin fotos), nombre y la etiqueta "Cliente de FACEC". En móvil se apilan; en escritorio van en 3 columnas.

1. **Jaqueline Gonzales**: "Probé FACEC para uso personal y fue tan eficiente que se lo he recomendado a muchos de mis clientes."
2. **Ronal Paucar**: "Empecé solo facturando, pero cuando me contaron del plan financiero no dudé en contratarlo. Ahora tengo el control total de mis finanzas."
3. **Edison Solorzano**: "FACEC me facilitó llevar el inventario de mi negocio. Ahora controlo mi stock y, lo más importante, conozco mis números."

## 6. Temporada navideña (1 de diciembre – 6 de enero)

No es una promo, solo decoración y un mensaje de finanzas. Debe activarse y desactivarse sola por fecha.

- Crea un solo helper `isNavidad()` que devuelva `true` entre el 1 de diciembre y el 6 de enero (inclusive), usando la zona horaria **America/Guayaquil**. Si el sitio tiene render en servidor, evalúa la fecha ahí para que no haya parpadeo al cargar.
- Para probarlo antes de diciembre, permite forzarlo con `?navidad=1` en la URL.
- **Hero en temporada:**
  - Título: **"Esta Navidad vende más… y sabe cuánto ganaste"**
  - Subtítulo: "Factura tus ventas de temporada, paga el décimo tercero a tiempo y cierra el año con tus cuentas claras."
  - Fuera de temporada vuelve el hero actual sin cambios.
- **Nieve:**
  - Copos suaves en un `<canvas>` detrás del contenido del hero, con `pointer-events: none` y `aria-hidden`.
  - Máximo 40 copos en escritorio y 20 en móvil. Que nunca tapen el texto ni los botones.
  - Pausa la animación con la Page Visibility API cuando la pestaña no está visible.
  - Desactívala por completo con `prefers-reduced-motion: reduce`.
  - Nada de librerías externas: canvas y requestAnimationFrame.
- **Botón "Prueba gratis 1 mes":** un destello dorado sutil que lo cruce cada 4–5 segundos. Solo CSS y también desactivado con reduced motion.
- La decoración debe sentirse elegante y con la paleta actual de FACEC (azul marino y dorado), no recargada.

## 7. Verificación antes de terminar

- Corre el build y confirma que no hay errores.
- Revisa el sitio a 375 px de ancho (móvil) y a 1440 px (escritorio), con y sin `?navidad=1`.
- Desactiva JavaScript y confirma que los contadores muestran +1.200 y +400.000.
- Confirma que el modo navidad no baja notablemente el rendimiento en móvil (Lighthouse).
- Busca en todo el código "Autorizado por el SRI", "Ahorra 30%", "cuenta gratis" y "/mes" y confirma que ya no quedan.
- En la sección de precios, prueba las 20 combinaciones (2 planes × 5 niveles × con/sin firma) y confirma que cada precio coincide con la tabla. Prueba la barra con 5, 15, 25, 26, 50, 100, 101 y 300 al mes: revisa el nivel recomendado, el costo por comprobante y el aviso del paquete extra.
- Al final, dame un resumen de los archivos que cambiaste y cómo probar cada punto.
