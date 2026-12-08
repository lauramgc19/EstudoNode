const express = require('express');

const app = express();

app.get('/clientes', (req, res) => {
  res.send('Olá! Minha API está funcionando!');
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});