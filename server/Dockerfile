
FROM node:22-slim

WORKDIR /app/server

COPY server/package*.json ./
RUN npm ci

COPY server/ .

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "index.js"]
