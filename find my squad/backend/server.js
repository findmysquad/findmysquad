const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Rotas
const users = require('./routes/users');
app.use('/users', users);

app.get('/', (req, res) => {
  res.send('🚀 Happy Game API rodando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});