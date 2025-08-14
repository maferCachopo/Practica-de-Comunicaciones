// backend/server.js

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middlewares: Estos son necesarios para que el frontend y backend se comuniquen bien
app.use(cors()); // Permite que tu frontend haga peticiones a este servidor
app.use(express.json()); // Permite al servidor entender el JSON que envía el frontend

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Intenta conectar a la base de datos
db.connect(err => {
  if (err) {
    // Si hay un error aquí, el servidor no puede empezar. Revisa las credenciales.
    console.error('Error al conectar a la base de datos:', err);
    return;
  }
  console.log('Conectado exitosamente a la base de datos MySQL.');
});

// --- DEFINICIÓN DE LAS RUTAS DEL API ---

// RUTA GET: Se activa cuando el frontend pide la lista de posts
app.get('/api/posts', (req, res) => {
  // La consulta SQL para seleccionar todos los posts y ordenarlos por el más nuevo
  const sql = 'SELECT * FROM posts ORDER BY created_at DESC';
  
  db.query(sql, (err, results) => {
    if (err) {
      // Si la consulta falla (ej: la tabla 'posts' no existe), manda un error 500
      console.error("Error en la consulta SQL (GET):", err);
      return res.status(500).send('Error en el servidor al obtener los posts');
    }
    // Si todo va bien, envía la lista de posts al frontend
    res.json(results);
  });
});

// RUTA POST: Se activa cuando envías el formulario de "Nueva Entrada"
app.post('/api/posts', (req, res) => {
  // Extrae el título y el contenido del cuerpo de la petición
  const { title, content } = req.body;

  // La consulta SQL para insertar un nuevo registro en la tabla
  const sql = 'INSERT INTO posts (title, content) VALUES (?, ?)';
  
  db.query(sql, [title, content], (err, result) => {
    if (err) {
      // Si la inserción falla, manda un error 500
      console.error("Error en la consulta SQL (POST):", err);
      return res.status(500).send('Error en el servidor al crear el post');
    }
    // Si todo va bien, responde con un estado 201 (Creado) y los datos del nuevo post
    res.status(201).json({ id: result.insertId, title, content });
  });
});


const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en el puerto ${PORT}`);
});