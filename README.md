# ORVIX Barbería · Demo web

Sitio estático adaptable para una barbería ficticia. Precios, testimonios y datos comerciales son demostrativos. El logotipo real se incorpora cuando el negocio lo proporcione.

## Estructura

- `index.html`: estructura de la página y cargas de servicios externos.
- `css/styles.css`: identidad visual con variables al inicio y ajustes móviles.
- `js/config.js`: fuente única de los datos del negocio, servicios, siete calendarios, chatbot y recursos visuales.
- `js/main.js`: renderizado, navegación, modal de reservas, chat y animaciones.
- `assets/general/`: fotografía principal y retrato demostrativo.
- `assets/servicios/`: siete fotografías de servicios.
- `assets/logo/`: archivo SVG de referencia como espacio preparado para el logotipo definitivo.

## Ejecutar

Abre la carpeta en VS Code, instala/usa Live Server y selecciona `index.html` → **Open with Live Server**. También puede servirse con cualquier servidor estático local. No requiere npm, frameworks ni compilación. Hace falta conexión a Internet para Google Fonts, Digital Owner System y LeadConnector.

## Cambiar los datos

Edita `js/config.js`. `business` contiene nombre, eslogan, dirección, ciudad, estado, país, horarios, datos del barbero, redes y ruta de logotipo. `services` define contenido, precios, duración, imagen y calendario; cambia `active` a `false` para ocultar un servicio. La página dibuja las tarjetas y el selector de reservas desde esta lista.

La dirección es solo la referencia proporcionada (Antonio Plaza, San Miguel de Allende). El mapa abre una búsqueda por texto y no muestra un marcador de coordenadas inventadas. Confirma la dirección exacta antes de publicar.

## Calendarios Digital Owner System

El servicio `corte` ya contiene el calendario de demostración entregado. Las otras seis propiedades (`corteNinos`, `rasurado`, `barba`, `afeitado`, `barbaPremium`, `cejas`) están vacías deliberadamente. Cuando tengas cada URL, pégala en su propiedad respectiva; no hace falta modificar `main.js`. El script `form_embed.js` se inserta una sola vez, al abrir el primer calendario configurado. Al cerrar el diálogo se retira el iframe para detener su sesión.

El sitio solicita el iframe de Digital Owner System en el modal. El formulario se ejecuta dentro del dominio externo; el sitio no puede controlar su contenido ni asegurar disponibilidad/cookies/pagos desde el navegador. El proveedor puede limitar el embebido mediante cabeceras o políticas del navegador. Si no aparece, usa la URL del calendario como enlace externo desde una página de reserva (o configura el proveedor para permitir el dominio); el modal muestra espacios vacíos como pendientes, sin enlaces inventados.

## Chat LeadConnector

Se incluyó el loader original con el ID `6b23804eafbbd9713eff8fc7`. Los botones llaman la API pública documentada `window.leadConnector.chatWidget.openWidget()` y esperan el evento `LC_chatWidgetLoaded` si el script aún se inicializa. Si el proveedor modifica su API, revisa la [documentación oficial de eventos y API del widget](https://help.gohighlevel.com/support/solutions/articles/48001191051-web-chat-widget-advanced-configurations-public-api-events). No se crea un chat simulado.

## Sustituir logotipo y fotografías

Reemplaza `assets/logo/logo-placeholder.svg` con el logo proporcionado y actualiza `business.logo` en `js/config.js`. Mantén el fondo transparente y proporción cuadrada para el encabezado y el pie. Sustituye las rutas bajo `services[].image`, `visual.heroImage`, `visual.aboutImage` y `barbers[0].image` al cambiar fotografías. Las imágenes actuales son demostrativas y se guardan como JPEG optimizado.

## Colores externos recomendados

- Digital Owner System: fondo `#F3EDE2` (marfil), color principal `#493326` (espresso). Si el fondo de la herramienta se refiere al área de formulario y queda demasiado claro, prueba arena `#E9DDCE`.
- LeadConnector: el control principal/launcher en `#74765B` (oliva); fondos de conversación `#F3EDE2`; texto `#493326`; acentos/botones `#B58A65`. Ajusta cada campo con esos HEX según el nombre que muestre tu panel. Los campos exactos pueden variar por versión; una captura del panel permitiría asignar cada color por nombre sin suponer controles.

## Integraciones y límites

Digital Owner System y LeadConnector necesitan estar activos y configurados en sus propias cuentas. Los seis calendarios aún no existen. En redes se usan `#pendiente-...` y el código informa que el enlace requiere configuración. No se ha inventado información de ubicación adicional.
