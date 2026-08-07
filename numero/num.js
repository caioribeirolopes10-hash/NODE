const express = require("express");
const app = express();

app.use(express.json());
const secretNumber = Math.floor(Math.random() * 101);
console.log("Número secreto (debug):", secretNumber);
app.post("/guess", (req, res) => {
  const guess = req.body.guess;

  if (guess === undefined) {
    return res.send("Envie um número.");
  }

  if (guess > secretNumber) {
    return res.send("Menor");
  }

  if (guess < secretNumber) {
    return res.send("Maior");
  }

  return res.send("Correto!");
});

// 🚀 inicia servidor
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});