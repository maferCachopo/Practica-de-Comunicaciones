-- db/init.sql

-- Selecciona la base de datos 'blog' que fue creada por las variables de entorno.
USE blog;

-- Crea la tabla 'posts' si no existe.
CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserta algunos datos de ejemplo para probar.
INSERT INTO posts (title, content) VALUES
('¡Bienvenido a mi Blog Dockerizado!', 'Este es el primer post. Si puedes verlo, ¡significa que la conexión entre el frontend, backend y la base de datos funciona!'),
('Sobre Docker Compose', 'Docker Compose es una herramienta increíble para definir y ejecutar aplicaciones Docker multi-contenedor.');