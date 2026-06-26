
// On importe Express, un framework web léger pour Node.js
const express = require('express');

// On crée l'application
const app = express();

// On définit une route : quand quelqu'un visite "/", on répond
app.get('/', (req, res) => {
  res.send('Hello depuis Docker ! 🐳');
});

// On démarre le serveur sur le port 3000
app.listen(3000, () => {
  console.log('Serveur démarré sur le port 3000');
});