const express = require('express');
const app = express();
app.use(express.json());

app.use('/home', (req, res) => res.send('<h1>Home</h1>'));
app.post('/login', (req, res) => res.json({msg: 'Login recebido', dados: req.body }));
res.json({
  "nome" : "Pão de sal", 
    "email" : "elpepe@gmail.com",
    "cpf" : "123456789", 
    "senha" : "shaulinmatadordeporco"}
)


app.listen(3000, () => console.log('Rodando na porta 3000'));