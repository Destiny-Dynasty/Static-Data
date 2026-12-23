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
