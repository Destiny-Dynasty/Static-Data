# Web de Destiny Dynasty

Recursos públicos en https://data.destinydynasty.site/

## Rutas
- `/`: portada real, sin redirección.
- `/descargar/`: descarga oficial de Destiny Launcher para Windows.
- `/novedades/`: todas las novedades.
- `/legal/`: índice legal.
- `/legal/condiciones/` y `/legal/privacidad/`: documentos legales.
- `/novedades/<noticia>/`: artículos.

Cada página es un directorio con index.html; las URL públicas no llevan extensión.

## Repositorios
Este repositorio reúne la web, los artículos, las imágenes y el feed del launcher. La única fuente editorial es `news.json`, publicada en https://data.destinydynasty.site/news.json. No hay copias del feed ni otro repositorio necesario para publicar novedades.

## Publicar novedades
1. Subir el banner a `images/` con un nombre nuevo.
2. Añadir o editar una entrada en `news.json`: id único, caption de hasta 90 caracteres, imageUrl relativo al feed, linkUrl HTTPS a la noticia y enabled booleano opcional.
El campo opcional `webImageUrl` permite usar una ilustración sin texto en las tarjetas de la web; el launcher sigue mostrando `imageUrl`.

3. Crear el artículo en `novedades/<nombre>/index.html` y enlazar su URL sin extensión.
4. Ejecutar `node tools/check-site.mjs` y publicar en main. Web y launcher leen el mismo feed; se muestran hasta ocho noticias activas. `enabled: false` o retirar la entrada la oculta; `items: []` vacía el carrusel.

Los archivos del modpack y las cuentas de los jugadores no pertenecen a este repositorio.

Destiny-Launcher, Modpack y Modpack-Lite siguen manteniendo sus responsabilidades independientes.

Publicación: GitHub Pages sirve la raíz de main. Validar con node tools/check-site.mjs y node --check site.js antes de publicar.

## Descarga del launcher
La página `descargar/index.html` enlaza directamente al instalador `DestinyLauncherSetup.exe` de la release v1.0.0. El enlace funciona sin JavaScript ni consultas a la API. Al publicar una nueva versión, actualizar allí el enlace, la versión y el tamaño.


## Conexión del launcher

El archivo público [launcher/server.json](launcher/server.json) gestiona el destino de Minecraft para Windows y Linux. El botón de copiar de esta web también consulta ese archivo. No incluyas contraseñas ni claves.

| Campo | Uso |
| --- | --- |
| `schemaVersion` | Mantén el valor 1. |
| `address` | Dominio público sin protocolo, ruta ni puerto, o una IPv4 pública. |
| `port` | Usa 25565 con un dominio que tenga registro SRV de Minecraft. Para conexión directa especifica el puerto real. |
| `autoJoinEnabled` | Con `false`, los jugadores entran al menú incluso si activaron la conexión automática. |
| `maintenance` | Con `true`, el launcher indica mantenimiento y omite la conexión automática. |

La configuración se reutiliza durante cinco minutos. Si falla Pages, el launcher intenta leer la misma ruta en GitHub Raw. Si tampoco está disponible, admite la copia local válida durante un máximo de 24 horas. Sin datos válidos, Minecraft abre su menú.

El archivo `CNAME` conecta GitHub Pages con `data.destinydynasty.site`. Consérvalo al publicar el contenido.
