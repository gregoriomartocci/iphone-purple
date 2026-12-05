# Servidor propio (Mac mini)

Todo lo necesario para correr iPhone Purple en una Mac mini propia, sin
Vercel. Está probado: el sitio, el lector y las tareas se construyen y
arrancan con Docker.

## Qué corre

| Servicio | Qué es                                                                 |
| -------- | ---------------------------------------------------------------------- |
| `sitio`  | El sitio y el panel (Next.js en modo standalone)                       |
| `lector` | El lector de WhatsApp, con su sesión en un volumen                     |
| `tareas` | La actualización diaria del catálogo, lunes a sábado 12:30 (Argentina) |
| `tunel`  | Cloudflare Tunnel: publica el sitio en el dominio sin abrir puertos    |

La base de datos sigue en **Supabase** (respaldos y disponibilidad propios,
sin depender de la luz de la casa). Las fotos viven en el repositorio
(`public/productos`). Para tener también la base en tu poder:
`npm run base:respaldar` baja todas las tablas a JSON.

## Primera vez

1. **Preparar la Mac mini**
   - Instalar [OrbStack](https://orbstack.dev) o Docker Desktop.
   - Ajustes del Sistema → Batería/Energía: que no se suspenda nunca y que
     arranque sola después de un corte de luz.
   - Ideal: una UPS chica.
2. **Traer el proyecto**
   ```sh
   git clone https://github.com/gregoriomartocci/iphone-purple.git
   cd iphone-purple/deploy
   cp .env.produccion.ejemplo .env.produccion   # y completar los valores
   ```
3. **Pasar la sesión de WhatsApp** (para no escanear el QR de nuevo): copiar
   la carpeta `.whatsapp-auth` de la Mac actual al volumen del lector, o
   escanear el QR una vez desde los logs (`docker compose logs -f lector`).
   Apagar el lector de la Mac vieja antes: dos lectores con la misma sesión
   se pisan.
4. **Levantar todo**
   ```sh
   docker compose --env-file .env.produccion up -d --build
   ```
   El sitio queda en http://127.0.0.1:3000 de la Mac mini.
5. **Publicarlo en el dominio**
   - En Cloudflare (gratis): agregar el dominio, crear un Tunnel en Zero
     Trust → Networks → Tunnels, con el hostname `iphonepurple.com.ar`
     apuntando a `http://sitio:3000`. Copiar el token a
     `CLOUDFLARE_TUNNEL_TOKEN`.
   - `docker compose --env-file .env.produccion --profile publico up -d`
   - Probar con el subdominio de prueba que da Cloudflare y recién después
     cambiar el DNS del dominio. Vercel puede quedar prendido unos días como
     respaldo: volver es cambiar el DNS de nuevo.

## Día a día

```sh
cd iphone-purple && git pull && cd deploy
docker compose --env-file .env.produccion up -d --build   # publicar cambios
docker compose ps                                          # estado
docker compose logs -f sitio                               # logs
```

Los contenedores se reinician solos si se caen o si se reinicia la Mac
(`restart: unless-stopped`).

## Bueno saber

- La imagen del sitio no lleva claves: llegan al arrancar (`.env.produccion`)
  y al construir como secreto de BuildKit, que no queda en la imagen.
- Las variables `NEXT_PUBLIC_*` se escriben en el JavaScript al construir:
  si cambian, hay que reconstruir (`--build`).
- Las páginas guardan su caché en el volumen `cache-sitio`.
- Para varias Mac mini detrás del mismo dominio, la caché de páginas
  tendría que compartirse (ver la guía de self-hosting de Next.js). Con una
  sola no hace falta.
