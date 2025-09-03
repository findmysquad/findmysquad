const express = require('express');
const router = express.Router();

let users = [
  { id: 1, name: "Alice", game: "Valorant" },
  { id: 2, name: "Bruno", game: "League of Legends" }
];

// GET - listar usuários
router.get('/', (req, res) => {
  res.json(users);
});

// POST - adicionar usuário
router.post('/', (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = router;