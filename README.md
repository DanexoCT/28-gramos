# 28 Gramos Records

Landing editorial de 28 Gramos Records: música, 28Fest, colectivo, streetwear y contacto. Construida con React, TypeScript, Vite, Tailwind CSS, Motion y Lucide, utilizando el logotipo y las fotografías reales de la marca.

## Qué incluye

- Hero fotográfico y navegación responsive con menú móvil.
- El título «LOS 28» utiliza el número del logotipo original vectorizado en SVG, con fondo transparente y tamaño adaptable.
- Logotipo actualizado con la captura de 988 × 756 px facilitada el 13 de noviembre de 2026, conservado en WebP sin pérdida. El favicon y el número del título se derivan de esta versión; el script de fotografías los conserva al regenerar recursos.
- Lanzamiento destacado con portada oficial, enlaces de escucha y tracklist desplegable.
- Spotify como primera opción de escucha, junto con Apple Music y Amazon Music.
- Perfiles de JaguarG, Orlando Doble O y JAREDSSON con imágenes oficiales, tres temas populares por artista, dos lanzamientos y enlaces directos a las tres plataformas.
- Archivo de 28Fest y estado de los eventos calculado según la fecha de Ciudad de México.
- Galería de Halloween Edition con las 37 fotos proporcionadas: dos tomas principales y una tira fotográfica de escenario, disfraces, público y detalles, enlazada desde el flyer. Archivo desplazable, imágenes ampliables y variantes adaptadas a móvil.
- Galería con ampliación de imágenes, cierre con Escape y restauración del foco.
- Sección editorial de prendas y contacto mediante el Instagram oficial.
- Lookbook de merch con las 23 fotografías proporcionadas: dos imágenes protagonistas y una tira fotográfica de retratos, prendas, detalles y escenas del colectivo. Incluye imágenes ampliables, versiones WebP adaptadas a móvil y consulta por Instagram.
- Tres familias tipográficas locales: Barlow Condensed, DM Sans y Manufacturing Consent, con titulares góticos en mayúsculas, compactos y de trazo firme. Imágenes WebP, metadatos sociales y animaciones que respetan movimiento reducido.
- Entradas escalonadas, fotografía con movimiento lento, franja tipográfica continua, reflejos y luces de escenario automáticas en móvil.
- Detalles de interfaz inspirados en GTA: cinco estrellas, rótulos de misión y radar de distrito dibujado en SVG, con la paleta negra, blanca, roja y fucsia de 28 Gramos. El mapa es gráfico y no utiliza geolocalización.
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

Fuentes de los perfiles y del catálogo:

| Artista | Spotify | Apple Music | Amazon Music |
| --- | --- | --- | --- |
| JaguarG | [Perfil](https://open.spotify.com/artist/4yFP4cWnWznQzzdgbBdHDY) | [Perfil](https://music.apple.com/us/artist/jaguarg/1602882203) | [Perfil](https://music.amazon.in/artists/B09PLCN4JV/jaguarg) |
| Orlando Doble O | [Perfil](https://open.spotify.com/artist/5qLP4ibkcPEwLSE7nUBDFl) | [Perfil](https://music.apple.com/us/artist/orlando-doble-o/1608123222) | [Perfil](https://music.amazon.co.uk/artists/B09RVNW6N6/orlando-doble-o) |
| JAREDSSON | [Perfil](https://open.spotify.com/artist/2Sjwk0JjjIqJbvmm7n6sdr) | [Perfil](https://music.apple.com/us/artist/jaredsson/1636555248) | [Perfil](https://music.amazon.com/artists/B0B7P9X92J/jaredsson) |

La imagen de JaguarG procede de la captura de perfil facilitada por el usuario; conserva la referencia elegida, aunque la imagen actual de Spotify difiere. La de Orlando Doble O procede de su perfil de Spotify. La imagen de JAREDSSON es la portada oficial de [Cargo Lo Mio](https://open.spotify.com/track/03N5CUy0xOBl7cQ4zcf4e3), coherente con la referencia facilitada. Se sirven copias WebP locales; no se cargan reproductores, rastreadores ni audio automático de las plataformas.

Edita `src/data/content.ts` para cambiar enlaces, artistas, lanzamientos, fotografías y eventos. Cada evento admite nombre, edición, fecha ISO `AAAA-MM-DD`, lugar, dirección, imagen y enlace de información. El estado se calcula con la fecha del visitante en la zona `America/Mexico_City`; una fecha vacía significa «por anunciar». No hay venta, precios históricos ni audio simulado.

- Instagram oficial: https://www.instagram.com/28gramosrecords/
- Música y portada verificadas: https://music.apple.com/us/album/5-estrellas/6810184416
- Spotify: https://open.spotify.com/album/4CTfRPq2XHiAT4AgysxKav (verificado desde https://distrokid.com/hyperfollow/orlandodobleo/5-estrellas).
- Enlace alternativo: https://music.amazon.co.uk/albums/B0HJ8FF33S
- La edición Halloween de 28Fest corresponde al 17 de octubre de 2026 y figura como archivo. Fecha, lugar y fotografías proceden de las referencias facilitadas.

Las imágenes optimizadas ya están incluidas en `public/`. Para regenerarlas a partir de los originales proporcionados:

```sh
node scripts/prepare-assets.mjs "ruta/al/directorio/de/referencias"
```

El lookbook de merch utiliza `src/data/merch.ts` y `src/components/Merch.css`. Dos fotos protagonistas se combinan con espacio editorial y un carrusel animado con las otras 21 imágenes. Conserva las 23 fotos y su orden, con flechas, arrastre con mouse y desplazamiento táctil en móvil. Los originales se conservan. Para regenerar sus imágenes con versiones de 400 y hasta 960 px y sus metadatos:

```sh
node scripts/prepare-merch.mjs "ruta/al/directorio/de/merch"
```

Las variantes WebP suman aproximadamente 1,8 MB y se cargan de forma diferida. Cada foto se puede ampliar en un diálogo accesible, recorrer con los botones Anterior/Siguiente o las flechas del teclado, y cerrar con Escape recuperando el foco original. El carrusel compartido está en `src/components/PhotoRail.tsx` y la ampliación en `src/components/PhotoLightbox.tsx`. Se desplaza continuamente desde que aparece en pantalla, a 52 píxeles por segundo, e invierte el sentido al llegar al extremo. Mantiene el movimiento con el mouse encima e incluye indicador de recorrido y botón de pausa. Se detiene al navegar con teclado, arrastrar, ampliar una imagen o salir de pantalla; también respeta la pausa global y la pestaña oculta. Con movimiento reducido, empieza detenido y el botón de reproducción permite activarlo expresamente. Las flechas del teclado, Inicio y Fin permiten recorrerlo manualmente. Las dos fotos protagonistas conservan su movimiento lento. La consulta de prendas dirige al Instagram de la marca; no se publican precios ni existencias sin confirmar.

La galería del 28Fest Halloween, del 17 de octubre de 2026, se edita en `src/data/halloween.ts` y `src/components/HalloweenGallery.css`. Se muestra junto al archivo del evento y conserva su fecha y lugar. Dos tomas principales de distintos tamaños dan paso al mismo carrusel animado con las otras 35 fotos. Todas se pueden ampliar y recorrer. Las vistas previas utilizan recortes editoriales y la ampliación muestra la foto completa. La toma principal tiene movimiento lento sujeto a las mismas preferencias de pausa y accesibilidad.

```sh
node scripts/prepare-halloween.mjs "ruta/al/directorio/Halloween event"
```

El generador prepara las variantes de 400 y hasta 960 px. Reutiliza cuatro fotografías del collage de merch cuando sus originales coinciden exactamente, evitando archivos y descargas duplicados. Las otras 33 fotos y sus variantes suman aproximadamente 3,1 MB, con carga diferida y metadatos de tamaño para mantener el espacio al cargar. Las escenas y los carteles son material documental de esta edición pasada.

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
