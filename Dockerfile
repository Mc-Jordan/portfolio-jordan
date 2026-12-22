# syntax=docker/dockerfile:1.7

# Build: Next.js static export to /app/out.
FROM node:24-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG COMMIT_SHA=local
ENV NEXT_PUBLIC_COMMIT_SHA=$COMMIT_SHA
RUN npm run build && rm -rf out/live

# Serve: plain HTML from an unprivileged nginx (uid 101, port 8080).
FROM nginxinc/nginx-unprivileged:1.29-alpine
# The base tag lags behind Alpine security fixes: apply them at build time.
USER root
RUN apk upgrade --no-cache
USER 101
LABEL org.opencontainers.image.source="https://github.com/Mc-Jordan/portfolio-jordan" \
      org.opencontainers.image.description="mcjordan.cloud, static build served by nginx"
COPY deploy/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
