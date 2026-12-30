# 28 Gramos Records

Landing editorial de 28 Gramos Records: música, 28Fest, colectivo, streetwear y contacto. Construida con React, TypeScript, Vite, Tailwind CSS, Motion y Lucide, utilizando el logotipo y las fotografías reales de la marca.

## Qué incluye

- Hero fotográfico y navegación responsive con menú móvil.
- El título «LOS 28» utiliza el número del logotipo original vectorizado en SVG, con fondo transparente y tamaño adaptable.
- Logotipo actualizado a partir del PNG original de 9789 × 7291 px, conservado en `public/images/logo.png`. La navegación y el pie utilizan una versión WebP sin pérdida de 768 × 572 px con transparencia, y el favicon se genera del mismo PNG. `node scripts/prepare-logo.mjs` regenera las versiones para web; también acepta la ruta de un nuevo PNG. El número del título conserva su SVG y el script de fotografías respeta estos recursos.
- Álbumes destacados JAGUARG, de JaguarG, y 5 ESTRELLAS, de Orlando Doble O, con portadas oficiales, enlaces de escucha y listas desplegables de 16 y 15 temas, respectivamente.
- Spotify como primera opción de escucha, junto con Apple Music y Amazon Music.
- Perfiles de JaguarG y Orlando Doble O con imágenes oficiales, tres temas populares por artista, dos lanzamientos y enlaces directos a las tres plataformas.
- Apartado de colaboradores con McChakker como productor y Bernah Dorantes como músico en vivo. Cada ficha incluye retrato y acceso a Instagram; McChakker enlaza “RON AL VASO” en Spotify y Bernah invita a consultar presentaciones por @bernahdorantes. Se integra en el menú y mantiene los logos de fondo con pocos stickers.
- Archivo de 28Fest con dos entradas independientes: Halloween Edition, del 17 de octubre de 2026, y Pool Party de Semana Santa, del 17 de abril de 2025. Cada edición tiene portada fotográfica grande, fecha, lugar, dirección, cartel y galería propia; el estado se calcula según la fecha de Ciudad de México.
- Calendario mensual bajo los eventos con las fechas confirmadas de los álbumes y de 28Fest, filtros de estrenos y eventos, regreso a hoy, archivo de fechas y enlaces a las galerías o álbumes. Las fechas pasadas aparecen como archivo; no se inventan próximos anuncios.
- Galerías de Halloween y Pool Party con las 37 y 6 fotografías proporcionadas, respectivamente. Se abre una sola edición a la vez, con carrusel animado, ampliación, regreso al archivo, cambio de evento y enlaces directos compartibles.
- Galería con ampliación de imágenes, cierre con Escape y restauración del foco.
- La clica combina el collage original con dos fotos de grupo nuevas, en blanco y negro y con luz roja. Sus cuatro imágenes se recorren desde la ampliación con flechas y conservan sus metadatos de tamaño.
- Sección editorial de prendas, contacto por Instagram y enlaces a TikTok y YouTube.
- Lookbook de merch con 23 tomas: una animación protagonista, una foto destacada y una tira fotográfica de retratos, prendas, detalles y escenas del colectivo. Incluye las fotos de la moto y del dije de 28 Gramos, imágenes ampliables, versiones WebP adaptadas a móvil y consulta por Instagram.
- Tres familias tipográficas locales: Barlow Condensed, DM Sans y Manufacturing Consent, con titulares góticos en mayúsculas, compactos y de trazo firme. Imágenes WebP, metadatos sociales y animaciones que respetan movimiento reducido.
- Entradas escalonadas, fotografía con movimiento lento, franja tipográfica continua, reflejos y luces de escenario automáticas en móvil.
- Detalles de interfaz inspirados en GTA: cinco estrellas que se rellenan y brillan de izquierda a derecha, permanecen encendidas y después se vacían de derecha a izquierda. El ciclo dura 12 segundos, con pausas en ambos extremos, y respeta la pausa global y el movimiento reducido. Incluye rótulos de misión y radar de distrito dibujado en SVG, con la paleta negra, blanca, roja y fucsia de 28 Gramos. El mapa es gráfico y no utiliza geolocalización.
- Hojas de cannabis en SVG como pequeños ornamentos y marca de agua editorial.
- Iconos de Apple Music y de la marca Amazon en SVG local, junto con el de Spotify.
- Cursor nativo con un brillo blanco pequeño únicamente con ratón; sin aro, estela ni ampliaciones. Botón de pausa y suspensión de efectos fuera de pantalla o con la pestaña oculta.

No requiere claves de API, cuentas adicionales ni backend.

Los iconos de [Apple Music](https://github.com/simple-icons/simple-icons/blob/develop/icons/applemusic.svg) y [Amazon](https://github.com/simple-icons/simple-icons/blob/13.0.0/icons/amazon.svg) proceden de Simple Icons (CC0). La licencia de Manufacturing Consent se incluye en `public/licenses/manufacturing-consent-OFL.txt`.

## Requisitos

Entorno verificado: Node.js 24.22.0 y npm 11.19.1. Las versiones de las dependencias están fijadas en `package-lock.json`.

## Desarrollo

```sh
git clone https://github.com/DanexoCT/28-gramos.git
cd 28-gramos
npm ci
npm run dev
```

En Windows PowerShell, utiliza `npm.cmd` si la política del equipo bloquea `npm.ps1`.

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia Vite en desarrollo. |
| `npm run build` | Comprueba TypeScript y genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |
| `npm run test:e2e` | Ejecuta las pruebas de navegador y accesibilidad. |

## Estructura

```text
public/                  Logotipo, fotografías, portada y favicon
src/components/          Navegación, secciones, galería y diálogos
src/data/content.ts      Artistas, lanzamientos, eventos y enlaces
src/styles.css           Sistema visual y ajustes responsive
scripts/prepare-assets.mjs  Preparación de recursos optimizados
tests/landing.spec.ts    Pruebas de interacción y accesibilidad
playwright.config.ts    Configuración de los cuatro tamaños de pantalla
```

## Contenido

Los perfiles se editan en `src/data/artists.ts`. Catálogos, créditos y enlaces se comprobaron el 13 de noviembre de 2026. Los temas son una selección de los primeros resultados del reproductor público de cada artista en Spotify, guardada como contenido editorial; no son estadísticas en vivo ni un ranking combinado. No se publican cifras de reproducciones o de oyentes.

Los colaboradores se añaden en `src/data/collaborators.ts`; `Collaborators.tsx` y `Collaborators.css` presentan cada ficha al final del contenido, después de merch y antes del contacto. El menú conserva el mismo orden. El nombre McChakker, su rol de productor y el Instagram [@vgprods](https://www.instagram.com/vgprods/) fueron facilitados por la marca. Su imagen procede de la captura de perfil proporcionada; se conserva completa y se encuadra únicamente el avatar mediante CSS, sin mostrar sus estadísticas. `node scripts/prepare-collaborator.mjs "ruta/a/la/captura.png"` regenera el WebP de unos 68 KB. Para futuros retratos normales se puede usar `portraitLayout: 'photo'`. El enlace a [RON AL VASO](https://open.spotify.com/track/3XFGOdu7T7M28LjBvKLuMg) muestra su participación junto a Orlando Doble O y Danny BR, sin atribuirle créditos específicos de producción, mezcla o máster.

Bernah Dorantes se presenta con música en vivo y el Instagram [@bernahdorantes](https://www.instagram.com/bernahdorantes/), conforme a la referencia proporcionada. Su ficha promociona sus presentaciones y el contacto para consultar fechas, sin mostrar enlaces de Spotify ni inventar disponibilidad, precios o catálogo. Su nueva imagen promocional azul se muestra completa mediante `portraitLayout: 'poster'`, con resolución de 1280 × 1280 y un WebP de unos 141 KB. Para regenerarla: `node scripts/prepare-collaborator.mjs "ruta/a/la/imagen.jpeg" bernah-dorantes`. El campo `featuredTrack` es opcional y `liveHighlight` permite destacar el trabajo en vivo.

Los álbumes destacados se editan en `src/data/content.ts`, en `musicReleases`. JAGUARG se añadió el 28 de diciembre de 2026: portada, fecha del 15 de marzo de 2025, crédito y temas verificados en [Apple Music](https://music.apple.com/mx/album/jaguarg/1799223008) y [Amazon Music](https://music.amazon.com/tracks/B0DYVSGVSM). Cada álbum conserva su portada, fecha, crédito, enlaces y lista de temas.

Fuentes de los perfiles y del catálogo:

| Artista | Spotify | Apple Music | Amazon Music |
| --- | --- | --- | --- |
| JaguarG | [Perfil](https://open.spotify.com/artist/4yFP4cWnWznQzzdgbBdHDY) | [Perfil](https://music.apple.com/us/artist/jaguarg/1602882203) | [Perfil](https://music.amazon.in/artists/B09PLCN4JV/jaguarg) |
| Orlando Doble O | [Perfil](https://open.spotify.com/artist/5qLP4ibkcPEwLSE7nUBDFl) | [Perfil](https://music.apple.com/us/artist/orlando-doble-o/1608123222) | [Perfil](https://music.amazon.co.uk/artists/B09RVNW6N6/orlando-doble-o) |

La imagen de JaguarG procede de la captura de perfil facilitada por el usuario; conserva la referencia elegida, aunque la imagen actual de Spotify difiere. La de Orlando Doble O procede de su perfil de Spotify. Se sirven copias WebP locales; no se cargan reproductores, rastreadores ni audio automático de las plataformas.

Edita `src/data/content.ts` para cambiar enlaces, artistas, lanzamientos, fotografías y eventos. Cada evento admite nombre, edición, fecha ISO `AAAA-MM-DD`, lugar, dirección, imagen y enlace de información. El estado se calcula con la fecha del visitante en la zona `America/Mexico_City`; una fecha vacía significa «por anunciar». No hay venta, precios históricos ni audio simulado.

- Instagram oficial: https://www.instagram.com/28gramosrecords/
- TikTok: https://www.tiktok.com/@28gramosrecords (enlace facilitado por la marca).
- YouTube: https://youtu.be/dON6Vg6ygag (vídeo facilitado por la marca, enlazado desde contacto).
- Música y portada verificadas: https://music.apple.com/us/album/5-estrellas/6810184416
- Spotify: https://open.spotify.com/album/4CTfRPq2XHiAT4AgysxKav (verificado desde https://distrokid.com/hyperfollow/orlandodobleo/5-estrellas).
- Enlace alternativo: https://music.amazon.co.uk/albums/B0HJ8FF33S
- La edición Halloween de 28Fest corresponde al 17 de octubre de 2026 y figura como archivo. Fecha, lugar y fotografías proceden de las referencias facilitadas.

Las imágenes optimizadas ya están incluidas en `public/`. Para regenerarlas a partir de los originales proporcionados:

```sh
node scripts/prepare-assets.mjs "ruta/al/directorio/de/referencias"
```

Los 13 logos y stickers facilitados se distribuyen como fondos decorativos por el inicio, música, artistas, eventos, colectivo, merch y contacto. `BrandBackdrop.tsx` define el reparto y `BrandBackdrop.css` sus posiciones, opacidades y adaptación al móvil. El sticker “Hello” aparece sobre el collage del colectivo. Los archivos originales conservan sus colores y transparencia en las conversiones WebP; las capas de fondo no reciben clics ni aparecen en lectores de pantalla. Los 13 recursos suman aproximadamente 707 KB. Para regenerarlos:

```sh
node scripts/prepare-brand-art.mjs "ruta/al/directorio/LOGOS"
```

Los espacios amplios se completan con logos grandes de fondo y opacidad baja. Bajo la animación del merch aparece una única marca de agua horizontal, adaptada a móvil, que aprovecha el hueco existente en escritorio. Los stickers a color se limitan a dos acentos: la etiqueta “Hello” del colectivo y un pequeño parche entre álbumes. Los elementos decorativos no alteran el número de fotos ni capturan clics.

El lookbook de merch utiliza `src/data/merch.ts` y `src/components/Merch.css`. El GIF proporcionado sustituye al retrato principal de “De cerca. Sin pose.” y conserva su encuadre horizontal completo. Se sirve como WebP animado de 800 o 400 px, con los 314 fotogramas y la duración original de 20,94 segundos. Al pausar las animaciones o preferir movimiento reducido, se muestra su primer fotograma estático, también en la ampliación. La animación y sus variantes suman aproximadamente 9,5 MB frente a los 51,7 MB del GIF original. La segunda foto protagonista y el carrusel con las otras 21 imágenes conservan su orden, con flechas, arrastre con mouse y desplazamiento táctil en móvil. Las fotos de la moto y el dije se añaden al final; las dos tomas de boxeo retiradas siguen excluidas. Los originales se conservan. Para regenerar las fotos y sus metadatos:

```sh
node scripts/prepare-merch.mjs "ruta/al/directorio/de/merch"
```

La vitrina de playeras aparece antes del lookbook, en `MerchShowcase.tsx` y `MerchShowcase.css`, con los cuatro diseños de `src/data/merchProducts.ts`. Utiliza los recortes con transparencia de los PNG proporcionados por la marca; conserva los estampados originales. Con mouse, la prenda elegida crece un 22 %, sube 24 px y se coloca por delante de las demás, con una transición de 700 ms y sombra. El fondo permanece quieto y las otras playeras se atenúan. El foco de teclado activa el mismo efecto; la pausa global y el movimiento reducido lo detienen. En móvil se presenta una prenda grande a la vez: se desliza con el dedo, encaja al centro y se eleva suavemente al seleccionarse. Las flechas y el contador ofrecen una alternativa al gesto; tocar una playera abre la ampliación. El muro se muestra completo a lo ancho y se funde con una base oscura, sin recortar lateralmente los grafitis. Su galería recorre los cuatro modelos con teclado o botones y restaura el foco al cerrar. La consulta dirige al Instagram de la marca. Los WebP de 784 y 400 px suman unos 215 KB; se regeneran con `node scripts/prepare-merch-products.mjs "ruta/a/merch page"`. `tests/merch-showcase.spec.ts` cubre el relieve, la superposición, la pausa, la ampliación y el foco.

La vitrina y la ampliación de las playeras usan el fondo de concreto con grafitis extraído de la referencia de la marca. El muro permanece fijo y las prendas siguen siendo elementos independientes. El recurso se sirve en WebP de 1600 y 800 px, con etiquetas oscuras para mantener el contraste. La procedencia y el prompt de edición están en [docs/merch-background.md](docs/merch-background.md); las variantes se regeneran con `scripts/prepare-merch-background.mjs`.

En teléfonos de hasta 767 px, artistas usa retratos pequeños junto al nombre, tres accesos directos a plataformas y un desplegable de temas y lanzamientos. En escritorio el catálogo permanece abierto. La clica muestra sus cuatro fotos en dos filas de dos y permite ampliarlas completas; el sticker superpuesto queda reservado para escritorio. Los colaboradores reúnen retrato, nombre y perfil en una cabecera compacta, seguida de su promoción y contacto. Los títulos y espacios de estas secciones se ajustan a pantallas de 320 px. `tests/mobile-layout.spec.ts` comprueba la expansión del catálogo, el cambio entre composiciones, las cuatro fotos, los accesos de colaboradores y el deslizamiento táctil de la vitrina.

Las cuatro fotos editoriales adicionales se editan en `src/data/editorialPhotos.ts`. Dos se incluyen en `gallery` de `src/data/content.ts` y dos se añaden al carrusel de merch. Se preparan desde las capturas originales con `node scripts/prepare-editorial-photos.mjs "ruta/a/28gramos group"`. Las versiones completas y sus miniaturas suman unos 554 KB. No se atribuyen a ninguna edición de 28Fest sin confirmar su evento.

Para regenerar la animación, sus variantes y `src/data/merchAnimation.ts`:

```bash
node scripts/prepare-merch-animation.mjs "ruta/al/archivo.gif"
```

Las variantes WebP suman aproximadamente 1,8 MB y se cargan de forma diferida. Cada foto se puede ampliar en un diálogo accesible, recorrer con los botones Anterior/Siguiente o las flechas del teclado, y cerrar con Escape recuperando el foco original. El carrusel compartido está en `src/components/PhotoRail.tsx` y la ampliación en `src/components/PhotoLightbox.tsx`. Se desplaza continuamente desde que aparece en pantalla, a 52 píxeles por segundo, e invierte el sentido al llegar al extremo. Mantiene el movimiento con el mouse encima e incluye indicador de recorrido y botón de pausa. Se detiene al navegar con teclado, arrastrar, ampliar una imagen o salir de pantalla; también respeta la pausa global y la pestaña oculta. Con movimiento reducido, empieza detenido y el botón de reproducción permite activarlo expresamente. Las flechas del teclado, Inicio y Fin permiten recorrerlo manualmente. Las dos fotos protagonistas conservan su movimiento lento. La consulta de prendas dirige al Instagram de la marca; no se publican precios ni existencias sin confirmar.

Las fotos de la clica, el lookbook y los carruseles de eventos usan `PhotoCard.tsx` y `PhotoCard.css`: marco oscuro de esquinas suaves, número de archivo sobre la foto y pie integrado con categoría, título y flecha de ampliación. Toda la tarjeta es un único botón accesible, incluida la zona del título. Las proporciones editoriales y el collage se conservan; en móvil la clica sigue en dos filas de dos. Los eventos heredan su acento rosa o turquesa. El visor ampliado reúne una cabecera con título y marca, cierre circular, metadatos y controles de navegación enmarcados, con contador destacado. La descripción no se repite cuando coincide con el título.

Los visores de la clica, eventos, lookbook y playeras comparten una apertura de 580 ms con zoom del 84 % al 100 % y un ascenso de 40 px que desacelera al llegar. El fundido dura 180 ms y el enfoque suave, 280 ms: la foto se vuelve visible pronto y completa el acercamiento con peso. El fondo se oscurece y desenfoca gradualmente durante 400 ms, con una sombra neutra alrededor del panel. El cierre dura 200 ms y conserva el bloqueo de scroll hasta devolver el foco. Los flyers utilizan el mismo `Modal`. En `PhotoLightbox`, las flechas y el teclado deslizan y funden las fotos durante 340 ms según la dirección elegida. El área de imagen mantiene su altura para evitar saltos entre formatos y muestra cada fotografía completa; el fondo de las playeras permanece fijo. Se precargan las dos fotos vecinas y se espera la decodificación antes de sustituir la actual. La última selección tiene prioridad si se pulsa varias veces durante una carga lenta. Con pausa global o movimiento reducido, los cambios y el cierre son inmediatos y el lookbook usa su póster estático. `tests/lightbox-motion.spec.ts` comprueba ambas direcciones, una carga retrasada, las selecciones rápidas, el cierre, el foco y las preferencias de movimiento.

El archivo de eventos se edita en `src/data/eventArchives.ts`; `Events.tsx` muestra las dos portadas y `EventGallery.tsx` presenta la edición elegida. Los enlaces `#halloween-2026` y `#pool-party-2025` abren directamente su galería, conservan la navegación Atrás/Adelante y no mezclan fotografías. Cada edición tiene fecha, lugar, dirección, artistas en `lineup`, portada grande y una tira animada con el resto del álbum. Se incluyen únicamente nombres confirmados; los artistas de la Pool Party se añaden cuando se faciliten. Las fotos se amplían completas y las flechas recorren solo el evento seleccionado.

`EventCalendar.tsx` y `EventCalendar.css` muestran la agenda en `#calendario`, debajo del archivo de eventos. La composición compacta tiene un ancho máximo de 780 px. La hoja del mes tiene fondo negro, números claros y fechas seleccionadas en contraste: el título, los filtros y el archivo quedan fuera. La información de la fecha está en una ficha independiente que se superpone al borde derecho; en móvil se encaja sobre el borde inferior, sin tapar días ni controles. La ficha permanece quieta mientras la hoja se endereza al pasar el cursor o recibir foco de teclado, con una transición de 450 ms. El título usa tipografía gótica y el mismo isotipo 28 en SVG de la portada principal. En dispositivos táctiles, con movimiento reducido o con la pausa global activada la hoja permanece recta. `src/data/agenda.ts` combina las fechas ISO de los álbumes y eventos ya confirmados; `announcedDates` permite añadir futuros estrenos o eventos con nombre, fecha y destino real. La vista inicial muestra la próxima fecha confirmada o, si no existe, el último mes con fechas y la etiqueta “Archivo”. Se puede cambiar de mes, filtrar por tipo, volver a hoy y saltar a cualquier fecha del archivo. Hoy se calcula en la zona `America/Mexico_City`. Las pruebas de `tests/calendar.spec.ts` cubren el tamaño compacto, la superposición sin desplazamiento de la ficha, la inclinación, pausa, movimiento reducido, filtros, días de la semana, cambio de año, navegación con teclado y apertura de la galería desde la agenda.

Cada estrella del calendario corresponde a un día con un estreno o evento confirmado y respeta el filtro seleccionado. El día actual conserva su indicación accesible de fecha, sin añadirle una estrella por ser hoy.

La marca confirmó dos estrenos en `announcedDates`: “Lonely”, de McChakker, el 31 de diciembre de 2026, y “Soñaba sacarte del barrio”, de Orlando Doble O, el 10 de enero de 2027. Las fichas muestran el artista y el estado de la fecha. Los campos de enlace son opcionales y se completan cuando se facilita el destino oficial.

`Header.tsx` resalta el enlace de la sección visible con color, brillo y `aria-current="location"`; el menú móvil añade un borde lateral. La posición se calcula al desplazarse, cambiar de tamaño o cambiar el contenido, con lecturas agrupadas por `requestAnimationFrame`. La agenda y las galerías pertenecen a Eventos. El seguimiento no modifica la URL ni interfiere con el historial de las galerías. `tests/navigation.spec.ts` cubre el recorrido en ambos sentidos, los enlaces directos, el historial y el menú móvil.

Halloween Edition conserva las 37 fotografías de `src/data/halloween.ts`, su fecha del 17 de octubre de 2026, Terraza Diamante y el flyer de Comboe1. Las vistas previas utilizan recortes editoriales y la ampliación muestra la foto completa. La portada tiene movimiento lento sujeto a las preferencias de pausa y accesibilidad. Los estilos de ambas ediciones están en `src/components/EventArchive.css`.

```sh
node scripts/prepare-halloween.mjs "ruta/al/directorio/Halloween event"
```

El generador prepara las variantes de 400 y hasta 960 px. Reutiliza cuatro fotografías del collage de merch cuando sus originales coinciden exactamente, evitando archivos y descargas duplicados. Las otras 33 fotos y sus variantes suman aproximadamente 3,1 MB, con carga diferida y metadatos de tamaño para mantener el espacio al cargar. Las escenas y los carteles son material documental de esta edición pasada.

Pool Party utiliza las seis fotos compartidas el 28 de diciembre de 2026, correspondientes al evento del 17 de abril de 2025 en Terraza As de Oro, Avenida Tesoro. Su fecha y lugar proceden del usuario. Las fotos y miniaturas WebP suman menos de 1 MB y se editan en `src/data/poolParty.ts`. Se regeneran con:

```sh
node scripts/prepare-pool-party.mjs "ruta/al/directorio/de-las-fotos"
```

## Publicación

Sitio publicado: **https://danexoct.github.io/28-gramos/**.

GitHub Pages usa **GitHub Actions** como origen de publicación. El flujo `.github/workflows/deploy-pages.yml` instala las dependencias, comprueba TypeScript, compila Vite y publica exclusivamente `dist/` en cada push a `main`. También puede ejecutarse manualmente desde Actions.

La compilación y el despliegue se ejecutan en trabajos separados. El artefacto utiliza un nombre único por ejecución e intento; el despliegue recibe el nombre de la compilación que terminó correctamente, también al reintentar solo la publicación.

`base: '/28-gramos/'` en `vite.config.ts` y `src/lib/assets.ts` mantienen JavaScript, CSS e imágenes dentro de la ruta del repositorio. El servidor de desarrollo y la vista previa también sirven la landing en `/28-gramos/`.

Para cambiar de dominio o de ruta, actualiza `base`, la URL canónica y los metadatos sociales de `index.html`. La próxima fecha, enlaces de entradas y catálogo se añaden únicamente cuando estén confirmados.

## Verificación

Primero genera la compilación de producción:

```sh
npm run build
npm run test:e2e
```

La suite comprueba cuatro tamaños: 1440, 768, 390 y 320 px. Verifica navegación, tracklist, diálogos, recursos, iconos de plataformas, fechas, animaciones automáticas, brillo del cursor según el dispositivo, HUD, radar, pausa, movimiento reducido, recortes, desbordamiento y reglas de accesibilidad WCAG mediante axe. `tests/photo-rail.spec.ts` comprueba el avance automático, las pausas, el teclado y el arrastre de los carruseles.

Las pruebas usan Microsoft Edge si está instalado en Windows. En otros entornos, instala Chromium antes de ejecutarlas:

```sh
npx playwright install chromium
```

Los resultados y capturas se guardan en `test-results/` y están excluidos de Git, al igual que `node_modules/`, `dist/`, archivos de entorno y otros archivos generados. La galería de merch también se comprueba para recortes, recursos, ampliación con teclado, restauración del foco y movimiento reducido.

Para verificar la versión publicada con la misma suite, define `PLAYWRIGHT_BASE_URL=https://danexoct.github.io/28-gramos/` antes de ejecutar `npm run test:e2e`. Las pruebas comprueban que se entregue JavaScript compilado y que las imágenes carguen bajo `/28-gramos/`.
