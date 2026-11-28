# ---------- Etapa 1: instalar dependencias y generar el build de producción ----------
FROM node:20-alpine AS build
WORKDIR /app

# Copiamos primero solo los archivos de dependencias, para aprovechar el cache
COPY package.json package-lock.json ./
RUN npm ci

# Copiamos el resto del código y generamos la build (carpeta dist/)
COPY . .
RUN npm run build

# ---------- Etapa 2: servir los archivos estáticos con nginx ----------
FROM nginx:alpine

# Config propia de nginx, para que React Router funcione al recargar una ruta
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
