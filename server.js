const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

// Configuración necesaria
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // Sirve tus archivos HTML/JS/CSS

// Ruta principal para cargar tu App
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Ejemplo de ruta para mensajes (puedes ampliarla después)
app.post('/chat', (req, res) => {
    const userMessage = req.body.message;
    res.json({ response: "IA MATRIX: Recibido. Procesando datos..." });
});

// ESCUCHAR EN TODA LA RED (Para que el celular entre)
app.listen(PORT, '0.0.0.0', () => {
    console.log("========================================");
    console.log("✅ IA Matrix Pro está en línea");
    console.log(`💻 En PC: http://localhost:${PORT}`);
    console.log(`📱 En Celular: http://192.168.1.208:${PORT}`);
    console.log("========================================");
});