const express = require("express");
const app = express();

app.use(express.json());

// endpoint que seu HTML está chamando
async function sendGuess() {
  const input = document.getElementById("numberInput");
  const number = input.value;

  if (!number) {
    alert("Digite um número!");
    return;
  }

  try {
    const response = await fetch("/guess", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        guess: Number(number)
      })
    });

    const data = await response.json();

    console.log("Resposta do servidor:", data);
    alert("Resposta: " + JSON.stringify(data));

  } catch (error) {
    console.error("Erro na requisição:", error);
    alert("Erro ao enviar número.");
  }
}

// servidor rodando na porta 3000
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});