const express = require('express');
const app = express();
const PORT = 5000;

const NOMBRE = "David Paniagua";
const ALBUM = "Daft Punk - Random Access Memories";

app.get('/health', (req, res) => {
  res.send("Server OK");
});

app.get('/', (req, res) => {
  res.json({
    nombre: NOMBRE,
    album_favorito: ALBUM
  });
});

app.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`);
});