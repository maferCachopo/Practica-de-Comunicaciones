# Blog Sencillo con Arquitectura de 3 Capas y Docker

Este proyecto es una aplicación web de un blog simple que demuestra una arquitectura de tres capas (frontend, backend, base de datos), completamente containerizada utilizando Docker y Docker Compose.

## Características

-   **Frontend Interactivo:** Permite ver todas las publicaciones y enviar nuevas a través de un formulario.
-   **Backend RESTful:** Una API construida con Node.js y Express para gestionar las publicaciones.
-   **Base de Datos Persistente:** Utiliza MySQL para almacenar los datos de forma segura, con persistencia de datos gracias a los volúmenes de Docker.
-   **Orquestación Sencilla:** Todos los servicios (frontend, backend, base de datos) se levantan y conectan con un solo comando.

---

## Arquitectura y Tecnologías Utilizadas

El proyecto se divide en tres servicios principales orquestados por Docker Compose:

1.  **Frontend**:
    -   **Tecnología**: HTML, CSS, JavaScript vainilla.
    -   **Servidor**: Nginx (sirviendo contenido estático).
    -   **Puerto expuesto**: `8080`

2.  **Backend**:
    -   **Tecnología**: Node.js con Express.js.
    -   **Dependencias**: `express`, `mysql2`, `cors`.
    -   **Puerto expuesto**: `3001`

3.  **Base de Datos**:
    -   **Tecnología**: MySQL 8.0.
    -   **Inicialización**: Un script `init.sql` crea la tabla `posts` y la llena con datos de ejemplo al iniciar.

---

## Prerrequisitos

Para poder ejecutar este proyecto, necesitas tener instalado:

-   [Docker](https://www.docker.com/products/docker-desktop/)
-   [Docker Compose](https://docs.docker.com/compose/install/) (generalmente incluido con Docker Desktop).

---

## ¿Cómo ejecutar el proyecto?

Sigue estos sencillos pasos para levantar la aplicación completa:

1.  **Clona o descarga el repositorio** en tu máquina local.

2.  **Abre una terminal** y navega hasta la carpeta raíz del proyecto (donde se encuentra el archivo `docker-compose.yml`).

    bash
    cd ruta/a/comunicaciones-main
    

3.  **Ejecuta el siguiente comando** para construir las imágenes y levantar los contenedores en segundo plano (`-d`):

    bash
    docker-compose up --build -d
    

    La primera vez que ejecutes este comando, Docker descargará las imágenes base y construirá las de tu aplicación, por lo que podría tardar unos minutos.

4.  **¡Listo!** La aplicación ya está corriendo.

---

## ¿Cómo usar la aplicación?

Una vez que los contenedores estén en ejecución:

-   **Accede al blog** abriendo tu navegador web y visitando:
    `http://localhost:8080`

-   **Puedes probar la API del backend** directamente en:
    `http://localhost:3001/api/posts`

---

## Gestión de los Contenedores

-   **Para detener la aplicación:**
    En la misma carpeta, ejecuta:
    bash
    docker-compose down
    

-   **Para detener y eliminar los volúmenes** (esto borrará los datos de la base de datos):
    bash
    docker-compose down -v
    

