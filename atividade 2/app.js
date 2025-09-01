const express = require('express');
const app = express();
const PORT = 8081;

// Rota única
app.get("/calculadora/:operacao/:numUm/:numDois", (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.params;

        
        if (isNaN(n1) || isNaN(n2)) {
            return res.status(400).send("Erro 400. Os números inválidos");
        }

        const numeroUm = parseFloat(numUm);
        const numeroDois = parseFloat(numDois);

        let resultado;

        switch (operacao) {
            case "soma":
                resultado = n1 + n2;
                return res.status(200).send(`A soma de ${n1} e ${n2} é ${resultado}`);
            case "subtracao":
                resultado = n1 - n2;
                return res.status(200).send(`A subtração de ${n1} e ${n2} é ${resultado}`);
            case "multiplicacao":
                resultado = n1 * n2;
                return res.status(200).send(`A multiplicação de ${n1} e ${n2} é ${resultado}`);
            case "divisao":
                if (n2 === 0) {
                    return res.status(400).send("Erro: divisão por zero não é permitida");
                }
                resultado = n1 / n2;
                return res.status(200).send(`A divisão de ${n1} por ${n2} é ${resultado}`);
            default:
                return res.status(400).send(
                    "Erro 400. A operação está inválida. ultilize: soma, subtracao, multiplicacao ou divisao"
                );
        }

    } catch (error) {
        console.error(`Erro no processo: ${error}`);
        return res.status(500).send("Erro no processo da requisição");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});