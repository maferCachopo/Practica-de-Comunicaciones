// frontend/app.js

document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('posts-container');
    const newPostForm = document.getElementById('new-post-form');

    const API_URL = 'http://localhost:3001/api/posts'; 

    // Función para obtener todos los posts del backend y mostrarlos en la página
    async function fetchPosts() {
        try {
            const response = await fetch(API_URL);
            const posts = await response.json();

            postsContainer.innerHTML = ''; // Limpia el contenedor para no duplicar entradas
            posts.forEach(post => {
                const postElement = document.createElement('div');
                postElement.classList.add('post');
                postElement.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>${post.content}</p>
                `;
                postsContainer.appendChild(postElement);
            });
        } catch (error) {
            console.error('Error al obtener los posts:', error);
        }
    }

    // Función que se ejecuta cuando haces clic en el botón "Publicar"
    newPostForm.addEventListener('submit', async (e) => {
        // Previene que la página se recargue, que es el comportamiento por defecto de un formulario
        e.preventDefault(); 
        
        const title = document.getElementById('title').value;
        const content = document.getElementById('content').value;

        try {
            // Envía los datos nuevos al backend
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, content }),
            });

            // Si el backend confirma que la publicación fue exitosa...
            if (response.ok) {
                // Limpia los campos del formulario
                document.getElementById('title').value = '';
                document.getElementById('content').value = '';
                
                // Vuelve a cargar la lista de posts para que aparezca el nuevo
                fetchPosts(); 
            }
        } catch (error) {
            console.error('Error al crear el post:', error);
        }
    });

    // Llama a la función una vez al inicio para cargar los posts existentes
    fetchPosts();
});