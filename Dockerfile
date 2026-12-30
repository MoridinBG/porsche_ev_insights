FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-fund --no-audit
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
RUN apk add --no-cache tini
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-fund --no-audit && npm cache clean --force
COPY server/package.json server/package-lock.json ./server/
RUN npm ci --prefix server --omit=dev --ignore-scripts --no-fund --no-audit && npm cache clean --force
COPY server/*.ts ./server/
COPY api ./api
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
# Docker does not restart an unhealthy container. After three failed attempts, the check therefore kills Node, the only
# child of tini. The container exits and its restart policy starts it again. Without tini, Node is process 1, which
# cannot be killed from inside the container. The timeout must stay longer than all attempts together (45 s).
HEALTHCHECK --interval=1m --timeout=1m --start-period=10s --retries=1 CMD \
  for attempt in 1 2 3; do \
    wget -qO /dev/null -T 5 "http://127.0.0.1:${PORT:-3000}/api/porsche/health" && exit 0; \
    sleep 10; \
  done; \
  pkill -KILL -P 1; exit 1
ENTRYPOINT ["/sbin/tini", "--"]
# The session header carries the Porsche tokens and can be larger than the 16 KB that Node allows by default
CMD ["node", "--max-http-header-size=65536", "server/container.ts"]
