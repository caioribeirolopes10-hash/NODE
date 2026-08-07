const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    if (req.url === '/') {

        fs.readFile('inicial.html', (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end('Erro no servidor');
            } else {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        });

    }

    else if (req.url === '/post1') {

        fs.readFile('blog1.html', (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end('Erro no servidor');
            } else {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        });

    }

    else if (req.url === '/post2') {

        fs.readFile('blog2.html', (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end('Erro no servidor');
            } else {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        });

    }

    else {

        fs.readFile('404.html', (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end('Erro no servidor');
            } else {
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        });

    }

});

const port = 3000;
server.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}/`);
});