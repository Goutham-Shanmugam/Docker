FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
COPY src/ ./src
COPY public/ ./public
RUN npm ci
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# We'll proxy /api to backend via docker-compose reverse-proxy or use nginx config if needed
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]