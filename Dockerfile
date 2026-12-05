FROM node:20-alpine

WORKDIR /app

# Primero solo las dependencias (aprovecha la caché de Docker)
COPY package*.json ./
RUN npm ci --omit=dev

# Luego el código de la app
COPY --chown=node:node . .

ENV NODE_ENV=production
EXPOSE 3000

# No ejecutar como root
USER node

CMD ["node", "server.js"]