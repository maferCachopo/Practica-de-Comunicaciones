# frontend/Dockerfile

# Etapa 1: Utilizar una imagen base de Nginx
# Nginx es un servidor web de alto rendimiento ideal para servir contenido estático.
FROM nginx:1.25-alpine

# Copiar los archivos del frontend (HTML, JS, CSS) al directorio por defecto de Nginx
# que es donde Nginx busca los archivos para servir.
COPY . /usr/share/nginx/html

# Exponer el puerto 80, que es el puerto por defecto en el que Nginx escucha.
# Docker Compose se encargará de mapear este puerto al host.
EXPOSE 80