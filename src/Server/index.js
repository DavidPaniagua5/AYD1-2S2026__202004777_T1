const express = require('express');
const app = express();
const PORT = 3000;

const NOMBRE = "David Paniagua";
const CANCION = "David Kushner - Daylight";

app.get('/health', (req, res) => {
  res.send("Server OK");
});

app.get('/', (req, res) => {
  res.json({
    nombre: NOMBRE,
    cancion_favorita: CANCION
  });
});

app.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`);
});