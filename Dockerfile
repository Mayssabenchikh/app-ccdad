# Étape 1 : installe uniquement les dépendances de production
FROM node:22-alpine AS builder
WORKDIR /build
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Étape 2 : image finale, minimale et non-root
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
# npm et corepack ne servent pas à faire tourner l'appli : on les retire
RUN rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
COPY --from=builder /build/node_modules ./node_modules
COPY package.json app.js server.js ./
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION
USER 1000
EXPOSE 8080
CMD ["node", "server.js"]
