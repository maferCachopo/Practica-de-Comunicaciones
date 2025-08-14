# backend/Dockerfile

# Etapa 1: Utilizar una imagen base de Node.js.
# 'node:18-alpine' es una versión ligera, lo que resulta en una imagen más pequeña.
FROM node:18-alpine

# Establecer el directorio de trabajo dentro del contenedor.
# Todas las siguientes instrucciones se ejecutarán en este contexto.
WORKDIR /usr/src/app

# Copiar el 'package.json' y 'package-lock.json' (si existe).
# Hacemos esto primero para aprovechar el cache de Docker. Las dependencias
# solo se reinstalarán si estos archivos cambian.
COPY package*.json ./

# Instalar las dependencias del proyecto definidas en package.json.
RUN npm install

# Copiar el resto del código fuente de la aplicación al directorio de trabajo.
COPY . .

# Exponer el puerto 3001, que es el puerto en el que escucha nuestro servidor Express.
EXPOSE 3001

# Definir el comando que se ejecutará cuando el contenedor se inicie.
# 'npm start' ejecutará el script "start" definido en nuestro package.json.
CMD [ "npm", "start" ]