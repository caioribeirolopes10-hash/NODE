// Importando o módulo http
const http = require('http');
const fs = require('fs');

// Criando o servidor
const server = http.createServer((req, res) => { 
   const url = require('url');

if (req.url.startsWith('/Ola')) {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    const queryObject = url.parse(req.url, true).query;
    const nome = queryObject.nome;
    const idade = Number(queryObject.idade);

    if (idade > 18) {
        res.end(`Ola, ${nome}, voce eh maior de idade!\n`);
    } else {
        res.end(`Ola, ${nome}, voce eh menor de idade!\n`);
    }
    }
   
    else if (email === 'admin@etefmc.com.br') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        return res.status(200).send('Sucesso: Acesso confirmado para o administrador.');
    }
    
    else { 
        fs.readFile ('index.html', (err, data) => {
            if (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'text/html');
            res.end('Erro no servidor');
            } else {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html');
            res.end(data);
            
        }});
    }
});

// Especificando a porta
const port = 3000;
server.listen(port, () => {
 console.log(`Servidor rodando em http://localhost:${port}/`);
});
