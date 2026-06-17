const express = require('express');
const logger = require('./middlewares/logger');
const CatalogoRouter = require('./routes/videojuegos');
const app = express();

// middlewares globales
app.use(express.json()); // leer JSON del body
app.use(logger);

// rutas
app.use('/Catalogo', CatalogoRouter);

const PORT = 3500;

app.listen(PORT,() => 
    {
        console.log('Bienvenido al Certamen 3 ', PORT);
    }
);