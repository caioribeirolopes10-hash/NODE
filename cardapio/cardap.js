// Importando o módulo http
const http = require('http');
const fs = require('fs');

// Criando o servidor
const server = http.createServer((req, res) => {
    
    if (req.url === '/segunda-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end(`Ola, seja bem-vindo, hoje eh segunda-feira

Almoco

Arroz branco
Feijao carioca
File de frango grelhado
Pure de batata
Salada de alface, tomate e cenoura

Sobremesa

Gelatina de morango`);
        }
    else if (req.url === '/terca-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
       res.end(`Ola, seja bem-vindo, hoje eh terca-feira

Almoco

Arroz integral
Feijao preto
Carne assada ao molho
Abobrinha refogada
Salada de rucula com manga

Sobremesa

Pudim de leite`);
        }
    else if (req.url === '/quarta-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end(`Ola, seja bem-vindo, hoje eh quarta-feira

Almoco

Arroz branco
Lentilha cozida
Almondegas ao molho de tomate
Batata saute
Salada de repolho roxo e pepino

Sobremesa

Salada de frutas`);
        }
    else if (req.url === '/quinta-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end(`Ola, seja bem-vindo, hoje eh quinta-feira

Almoco

Arroz com cenoura
Feijao carioca
Peixe assado com ervas
Legumes no vapor
Salada verde com molho de limao

Sobremesa

Mousse de maracuja`);
        }
    else if (req.url === '/sexta-feira'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end(`Ola, seja bem-vindo, hoje eh sexta-feira

Almoco

Arroz branco
Feijao preto
Estrogonofe de frango
Batata palha
Salada de folhas variadas

Sobremesa

Brigadeiro de colher`);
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