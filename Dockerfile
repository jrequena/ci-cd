# Imagen base oficial: Node 24 LTS sobre Alpine Linux (pequeña, ~50 MB)
FROM node:26-alpine

# Modo producción: algunas librerías se optimizan con esta variable
ENV NODE_ENV=production

# Puerto por defecto. Se puede cambiar al arrancar: docker run -e PORT=8080 ...
ENV PORT=3000

# Versión de la app (el SHA del commit). La pasa el CI con --build-arg; en local queda "dev"
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# 1) Copiar SOLO los archivos de dependencias primero.
#    Docker cachea cada paso (capa): si package*.json no cambia,
#    reutiliza el "npm ci" anterior y el build es mucho más rápido.
COPY package.json package-lock.json ./

# 2) Instalar solo dependencias de producción (sin vitest ni eslint)
RUN npm ci --omit=dev

# 3) Ahora sí, copiar el código de la app
COPY src ./src

# Seguridad: no ejecutar como root. La imagen oficial trae el usuario "node"
USER node

# Documenta el puerto en el que escucha la app
EXPOSE 3000

# Docker comprueba cada 30 s si la app responde (usa el endpoint /health).
# Usa $PORT (no 3000 fijo) para que siga funcionando si cambias el puerto.
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:$PORT/health || exit 1

# Comando que se ejecuta al arrancar el contenedor
CMD ["node", "src/index.js"]
