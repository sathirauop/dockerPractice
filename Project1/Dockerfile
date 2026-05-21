FROM node:26-slim

WORKDIR /app

RUN npm install -g pnpm

COPY package.json ./
RUN pnpm install --config.dangerously-allow-all-builds=true

COPY . .

EXPOSE 5173

CMD ["pnpm", "run", "dev"]
