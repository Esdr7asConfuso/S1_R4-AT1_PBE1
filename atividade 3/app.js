const express = require("express");
const app = express();
const PORT = 8081;

// Rota com query parameters
app.get("/calculadora", (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send("ERRO 400. A requisição está Mal Feita.");
        }

        let resultado;
        switch (operacao) {
            case "soma":
                resultado = parseFloat(numUm) + parseFloat(numDois);
                break;
            case "subtracao":
                resultado = parseFloat(numUm) - parseFloat(numDois);
                break;
            case "multiplicacao":
                resultado = parseFloat(numUm) * parseFloat(numDois);
                break;
            case "divisao":
                if (parseFloat(numDois) === 0) {
                    return res.status(400).send("ERRO: Divisão por zero não é permitida.");
                }
                resultado = parseFloat(numUm) / parseFloat(numDois);
                break;
            default:
                return res.status(400).send("ERRO 400. A requisição está mal Feita.");
                break;
        }

        res.send(`O resultado da operação ${operacao} entre ${numUm} e ${numDois} é ${resultado}`);
    } catch (error) {
        console.error(`Erro ao proceder o resultado da operação: ${error}`);
        return res.status(500).send("Erro ao proceder a requisição");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
