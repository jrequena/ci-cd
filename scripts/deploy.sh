#!/usr/bin/env bash
# Despliega una imagen en Render y espera hasta que la versión nueva responda.
# Variables necesarias: DEPLOY_HOOK, APP_URL, IMAGE, VERSION
set -euo pipefail

# Falla con un mensaje claro si falta alguna configuración
: "${DEPLOY_HOOK:?Falta el secreto RENDER_DEPLOY_HOOK en el environment}"
: "${APP_URL:?Falta la variable APP_URL en el environment}"
: "${IMAGE:?Falta IMAGE}"
: "${VERSION:?Falta VERSION}"

# 1) Pedir a Render que despliegue ESA imagen exacta.
#    imgURL debe ir codificada para URL (":" → %3A, "/" → %2F).
IMG_CODIFICADA=$(jq -rn --arg v "$IMAGE" '$v | @uri')
echo "🚀 Solicitando despliegue de $IMAGE"
curl --fail --silent --show-error -X POST "${DEPLOY_HOOK}&imgURL=${IMG_CODIFICADA}" > /dev/null
echo "Render aceptó el despliegue"

# 2) Smoke test: esperar a que /health responda con la versión nueva.
#    El plan gratuito puede tardar en arrancar, por eso reintentamos (~10 min máximo).
for intento in $(seq 1 40); do
  en_linea=$(curl --fail --silent --max-time 10 "${APP_URL}/health" | jq -r '.version' || true)
  echo "Intento ${intento}: versión en línea = ${en_linea:-sin respuesta}"
  if [ "$en_linea" = "$VERSION" ]; then
    echo "✅ ${APP_URL} ya sirve la versión ${VERSION}"
    exit 0
  fi
  sleep 15
done

echo "❌ La versión nueva no respondió a tiempo. Revisa los logs en Render."
exit 1
