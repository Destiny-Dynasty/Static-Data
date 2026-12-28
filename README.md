# Datos públicos de Destiny Dynasty

GitHub Pages sirve los archivos de la rama principal. Conserva CNAME y .nojekyll. La web y los artículos se publican en [Destiny Dynasty](https://destinydynasty.site/novedades/).

- [index.json](https://data.destinydynasty.site/index.json) contiene el directorio de recursos.
- [news.json](https://data.destinydynasty.site/news.json) alimenta el carrusel del launcher.
- [launcher/server.json](https://data.destinydynasty.site/launcher/server.json) configura la conexión.
- La carpeta images contiene las portadas y recursos compartidos.

## Publicar novedades

1. Publica el artículo en la web principal y comprueba la URL final.
2. Sube la portada a images con un nombre nuevo para evitar copias antiguas en caché.
3. Añade la entrada a items en orden de presentación. Usa un id único y estable, caption de hasta 90 caracteres, imageUrl relativa al feed, linkUrl del artículo y enabled booleano. Actualiza también title y content en texto plano al editar el artículo. webImageUrl es opcional.
4. Ejecuta node tools/check-data.mjs antes de publicar en main. El launcher muestra hasta ocho entradas activas y abre los enlaces en el navegador. Usa enabled=false para ocultar una entrada o una lista vacía para vaciar el carrusel.

## Conexión del launcher

El archivo público [launcher/server.json](launcher/server.json) gestiona el destino de Minecraft para Windows y Linux. No incluyas contraseñas ni claves.

| Campo | Uso |
| --- | --- |
| `schemaVersion` | Mantén el valor 1. |
| `address` | Dominio público sin protocolo, ruta ni puerto, o una IPv4 pública. |
| `port` | Usa 25565 con un dominio que tenga registro SRV de Minecraft. Para conexión directa especifica el puerto real. |
| `autoJoinEnabled` | Con `false`, los jugadores entran al menú incluso si activaron la conexión automática. |
| `maintenance` | Con `true`, el launcher indica mantenimiento y omite la conexión automática. |

La configuración se reutiliza durante cinco minutos. Si falla Pages, el launcher intenta leer la misma ruta en GitHub Raw. Si tampoco está disponible, admite la copia local válida durante un máximo de 24 horas. Sin datos válidos, Minecraft abre su menú.

El archivo `CNAME` conecta GitHub Pages con `data.destinydynasty.site`. Consérvalo al publicar el contenido.

## Pantallas de carga de Destiny UI

[launcher/loading.json](launcher/loading.json) contiene los consejos en español e inglés. Se pueden actualizar sin publicar otro JAR. Conserva `schemaVersion` en 1. Usa de 1 a 80 entradas en `tips`, con `es` y `en` en texto sencillo de hasta 160 caracteres por idioma. Mantén el JSON por debajo de 48 KiB.

La lista `images` admite hasta 24 fondos. Usa rutas relativas como `images/loading/molino-v1.jpg`. Las imágenes deben ser JPEG horizontales, de hasta 1920 × 1080 y 1 MiB. Usa letras minúsculas, números, guiones y guiones bajos en el nombre. Sube el archivo antes de apuntar a él y cambia el nombre cuando cambie la imagen.

Para asociar un consejo a un fondo concreto, añade `"image": "images/loading/galeria-v1.jpg"` a ese consejo. La ruta debe estar en `images`. Si omites `image`, se elige un fondo aleatorio. El cliente conserva recursos locales para los fallos de red. Este catálogo es independiente de la dirección del servidor y del mantenimiento.
