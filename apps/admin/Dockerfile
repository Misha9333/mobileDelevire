FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY apps/admin/package.json apps/admin/package.json
RUN npm install
COPY apps/admin ./apps/admin
RUN npm run build -w apps/admin

FROM nginx:1.27-alpine
COPY --from=build /app/apps/admin/dist /usr/share/nginx/html
COPY infra/nginx/admin.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
