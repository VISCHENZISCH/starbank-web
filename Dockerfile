# Image du site StarBank : build de l'export statique Next.js, puis service par
# nginx sans root. Le HTTPS est fait par Caddy devant (deploy/compose.yaml).

FROM docker.io/library/node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Les NEXT_PUBLIC_* sont figées dans le JS au build.
ARG NEXT_PUBLIC_ONLINE_BANKING_URL
ARG NEXT_PUBLIC_SERVICES_OPEN_AT
RUN npm run build

FROM docker.io/nginxinc/nginx-unprivileged:1.29-alpine
COPY deploy/nginx/starbank.conf /etc/nginx/conf.d/default.conf
COPY deploy/nginx/starbank-headers.conf /etc/nginx/snippets/starbank-headers.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
