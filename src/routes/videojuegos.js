/*const express = require('express');
const router = express.Router();

//GET users  localhost:3000/videojuegos
router.get('/' , 
    (req, res) => {
        res.json(
            {videojuegos: ['']}
        );
    }
);
//GET videojuegos whith id locaholst:3000/videojuegos:id
router.get('/:id', 
    (req, res) => {
        res.json(
            {id: req.params.id}
        );
    }
 );

module.exports = router;*/

//Modificacion para mostar más datos
const express = require('express');
const router = express.Router();

// Base de datos temporal en memoria
let Catalogo = [
  { id: 1, titulo: 'Call of Duty Mobile', genero: 'Shooter' , anio:2015 ,clasificacion: 'genero'},
  { id: 2, titulo: 'Dragon Ball Legend', genero:'Combat' , anio:2018 ,clasificacion:'genero' },
  { id: 3, titulo: 'Solo Leveling: ARISE', genero: 'RPG' , anio:2025 ,clasificacion: 'genero'},
  { id: 4, titulo: 'PubG Mobile', genero: 'Shooter' , anio:2017 ,clasificacion:'genero' },
  { id: 5, titulo: 'Free Fire', genero: 'Shooter' , anio:2018 ,clasificacion: 'genero' },
];

// GET /videojuegos — obtener todos - GetAll
router.get(
  '/', (req, res) => {
    res.json(Catalogo);
  }
);

//GET 
router.get('/:id', (req, res) => {
  const Catalogo = Catalogo.find(Catalogo => Catalogo.id === parseInt(req.params.id));

  if (!Catalogo) {
    return res.status(404).json({ error: 'Catalogo no encontrado' });
  }
  res.json(Catalogo);
});


// POST /videojuego — crear nuevo videojuego
router.post(
  '/', (req, res) => {
  //usar dos atributos de la clase
  const { titulo, genero, anio } = req.body;
  const nuevoId = videojuegos.length > 0 ? videojuegos[videojuegos.length - 1].id + 1 : 1;
  const nuevoVideojuego = { id: nuevoId, titulo, genero, anio };
  //hacemos uso del empujar 
  users.push(nuevoVideojuego);
  res.status(201).json(nuevoVideojuego);
});

// PUT /users/:id — actualizar usuario
router.put('/:id', (req, res) => {
  const videojuegos = videojuegos.find(u => videojuegos.id === parseInt(req.params.id));
  if (!videojuegos) {
    return res.status(404).json({error: 'Videojuego no encontrado'});
  }
  const {titulo, genero, anio} = req.body;
  //Actualizamos solo los campos que llegaron
  if (titulo !== undefined) videojuegos.titulo = titulo;
  if (genero !== undefined) videojuegos.genero = genero;
  if (anio !== undefined) videojuegos.anio = anio;
  res.json(Catalogo);
}
);
// DELETE /users/:id — eliminar usuario
router.delete('/:id', (req, res) => {
  const index = Catalogo.findIndex(u => Catalogo.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Videojuego no encontrado' });
  }
  const eliminado = Catalogo.splice(index, 1)[0];
  res.json({ mensaje: 'Videojuego eliminado', videojuego: eliminado });
});
module.exports = router;