// Importando o módulo http
const http = require('http');
const fs = require('fs');

// Criando o servidor
const server = http.createServer((req, res) => {
    
    if (req.url === '/'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Ola, seja bem-vindo !\n');

    }
    else if (req.url === '/contato') { 
        res.statusCode = 100;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Para duvidas contate caioribeirolopes10@gmail.com ');
    }
    else if (req.url === '/redirecionamento') { 
        res.statusCode = 300;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Redirecionando para outra pagina ... ');
    }
    else if (req.url === '/erro no servidor') { 
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Erro no servidor, tente novamente mais tarde ');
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
