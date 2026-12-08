# Los retos de Marian

Retos para Marian con su gatita Stella Panque: escritura (trazo, sílabas, dictado, oraciones), lectura de comprensión con 4 niveles, signos de puntuación, sumas y restas, centenas/decenas/unidades, diccionario y juego de inglés, clima de Tijuana y notas curiosas. Los puntos se cambian por Robux.

- `public/` — la página (`index.html`, `app.js`, `data-extra.js`, `reporte.js`, `stella3d.js`) y el panel en vivo `papa.html` (en `/papa`).
- `netlify/functions/` — `evento` (actividad), `progreso` (progreso en la nube y botón GUARDAR), `panel` (panel de papás), `pagados` (vales) y `clima` (pronóstico de Tijuana, Open-Meteo).

## Publicar
Netlify publica solo cada vez que cambia algo en este repositorio (proyecto **retos-marian**, carpeta `public`).

## PIN de papás
El panel en vivo usa la variable `PAPA_PIN` de Netlify (si no existe, usa `2626`). El PIN de la Zona de papás dentro de la página se cambia en la propia página.
