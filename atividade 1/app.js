const express = require('express');
const app = express();
const PORT = 8081

app.get("/soma/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.params.numUm)
        const numDois =parseFloat(req.params.numDois)

        if (numUm == undefined || numDois == undefined) {
            return res.status(400).send(`O valor está incorreto}`);
        }

        res.status(200).send(`O valor da soma é ${numUm + numDois}`);
    } catch (error) {

        console.error(`Erro na soma:${error}`);
        res.status(500).send("Erro em concluir a soma");

    }
});

app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`);
});

app.get("/subtracao/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.params.numUm);
        const numDois=parseFloat(req.params.numDois);

        if(numUm == undefined || numDois == undefined) {
            return res.status(400).send(`O valor está incorreto`);
        }
        res.status(200).send(`O valor da subtração é ${numUm - numDois}`);
    }   catch (error) {

        console.error(`Erro na subtração:${error}`);
        res.status(500).send("Erro em concluir a subtração")

    }
});


app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`);
});

app.get("/mutiplicacao/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.params.numUm);
        const numDois=parseFloat(req.params.numDois);

        if(numUm == undefined || numDois == undefined) {
            return res.status(400).send(`O valor está incorreto`);
        }
        res.status(200).send(`O valor da multiplicação é ${numUm * numDois}`);
    }   catch (error) {

        console.error(`Erro na multiplicação:${error}`);
        res.status(500).send("Erro em concluir a multiplicação")

    }
});

    app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`);
});

app.get("/divisao/:numUm/:numDois", (req, res) => {
    try {
        const numUm = parseFloat(req.params.numUm);
        const numDois=parseFloat(req.params.numDois);

        if(numUm == undefined || numDois == undefined) {
            return res.status(400).send(`O valor está incorreto`);
        }
        res.status(200).send(`O valor da Divisão é ${numUm / numDois}`);
    }   catch (error) {

        console.error(`Erro na Divisão o:${error}`);
        res.status(500).send("Erro em concluir a Divisão")

    }
});

    app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`);
});


