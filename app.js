//importa o modulo express
const express = require("express");

// criar uma instância do espress, que representa o aplicativo web
const app = express()

// Define o número da porta onde o servidor vai escutar requisições 
const PORT = 8081;

// Inicia o servidor, que fica "escutando" na porta definida
// SEMPRE A ULTIMA LINHA DO CÓDIGO
app.listen(PORT,()=> {
    console.log(`servidor rodando na porta ${PORT}`);
});