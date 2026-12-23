# Se construye desde la raíz del repositorio (ver compose.yaml). La usan la API y el canal de avisos.
FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json ./
COPY servicio-ts/package.json servicio-ts/
COPY pruebas/package.json pruebas/
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund --workspace servicio-ts
COPY contratos contratos
COPY servicio-ts/src servicio-ts/src
USER node
CMD ["node", "servicio-ts/src/servidor-api.ts"]
