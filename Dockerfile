FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-fund --no-audit
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-fund --no-audit && npm cache clean --force
COPY server/package.json server/package-lock.json ./server/
RUN npm ci --prefix server --omit=dev --ignore-scripts --no-fund --no-audit && npm cache clean --force
COPY server/*.js ./server/
COPY api ./api
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=1m --timeout=5s --start-period=10s CMD wget -qO- "http://127.0.0.1:${PORT:-3000}/api/porsche/health" || exit 1
# The session header carries the Porsche tokens and can be larger than the 16 KB that Node allows by default
CMD ["node", "--max-http-header-size=65536", "server/container.js"]
