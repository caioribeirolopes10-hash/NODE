// Importando o módulo http
const http = require('http');
const fs = require('fs');

// Criando o servidor
const server = http.createServer((req, res) => {
    
    if (req.url === '/segunda-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Ola, seja bem-vindo, hoje eh segunda-feira !\n');
        }
    else if (req.url === '/terca-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Ola, seja bem-vindo, hoje eh segunda-feira !\n');
        }
    else if (req.url === '/quarta-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Ola, seja bem-vindo, hoje eh quarta-feira !\n');
        }
    else if (req.url === '/quinta-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Ola, seja bem-vindo, hoje eh quinta-feira !\n');
        }
    else if (req.url === '/sexta-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Ola, seja bem-vindo, hoje eh sexta-feira !\n');
        }
        else { 
            fs.readFile ('car.html', (err, data) => {
                if (err) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'text/html');
                res.end('Erro no servidor');
                } else {
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }});
    }});

// Especificando a porta
const port = 3000;
server.listen(port, () => {
 console.log(`Servidor rodando em http://localhost:${port}/`);
});