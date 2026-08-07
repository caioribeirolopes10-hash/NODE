// Importando o módulo http
const http = require('http');
const fs = require('fs');

// Criando o servidor
const server = http.createServer((req, res) => {
    
    if (req.url === '/'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Login realizado com sucesso!\n');

    }
    else if (req.url === '/erro no servidor') { 
        res.statusCode = 401;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Acesso negado. Faca login primeiro.');
    }
    else { 
        fs.readFile ('index.html', (err, data) => {
            if (err) {
            res.statusCode = 403;
            res.setHeader('Content-Type', 'text/html');
            res.end('Voce nao tem permissao para acessar esta area.');
            
        }});
    }
});

// Especificando a porta
const port = 3000;
server.listen(port, () => {
 console.log(`Servidor rodando em http://localhost:${port}/`);
});
