FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache openssl

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

# Generate prisma client
RUN npx prisma generate

RUN npm run build

EXPOSE 4000

# Production Deployment Boot Sequence
# Ensures database schema is pushed cleanly before server initialization
CMD ["sh", "-c", "npx prisma db push && npm run start:prod"]
