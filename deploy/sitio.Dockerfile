# Imagen del sitio para el servidor propio (Mac mini). Ver docs/servidor-propio.md.
#
# Tres etapas: dependencias, build y una imagen final chica con el build
# "standalone" de Next. La etapa "tareas" reusa las dependencias para correr
# la actualización diaria del catálogo con el código del repo.

FROM node:22-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM deps AS build
COPY . .
# Las variables NEXT_PUBLIC_ se escriben en el JavaScript del navegador al
# construir, así que tienen que llegar acá. Son públicas por definición.
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG NEXT_PUBLIC_APP_URL
ENV NEXT_OUTPUT=standalone NEXT_TELEMETRY_DISABLED=1
# El build lee la base para generar las fichas, así que necesita las mismas
# variables que en producción. Llegan como secreto de BuildKit: se montan solo
# durante este paso y no quedan guardadas en ninguna capa de la imagen.
RUN --mount=type=secret,id=env,target=/app/.env.production.local npm run build

FROM node:22-slim AS sitio
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
# La caché de páginas (ISR) vive acá: un volumen la conserva entre reinicios.
RUN mkdir -p .next/cache && chown node:node .next/cache
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]

FROM deps AS tareas
COPY . .
ENV NODE_ENV=production TZ=America/Argentina/Buenos_Aires
USER node
CMD ["node", "deploy/tareas.mjs"]
