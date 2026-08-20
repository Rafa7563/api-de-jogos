const express = require('express');
const fs = require('fs');
const app = express();
const ARQUIVO = 'dados.json';

app.use(express.json()); 
function lerDados() {
return JSON.parse(fs.readFileSync(ARQUIVO, "utf-8"));
}
function salvarDados(jogos) {
return fs.writeFileSync(ARQUIVO, JSON.stringify(jogos, null, 2));
}
app.get('/jogos', (req, res) => {
res.json(lerDados());
});
app.post('/jogos', (req, res) => {
const jogos = lerDados();
const novo = { id: Date.now(), ...req.body };
 jogos.push(novo);
salvarDados(jogos);
res.status(201).json(novo);
});

app.get('/jogos/:id', (req, res) => {
    const id = Number(req.params.id);
    const jogos = lerDados();
    const jogo = jogos.find(i => i.id === id);
    if (!jogo) {
        return res.status(404).json({ erro: 'Jogo não encontrado' });
    }
    res.json(jogo);
});
app.put('/jogos/:id', (req, res) => {
    const id = Number(req.params.id);
    const { jogo, genero, ano,  } = req.body;
    const jogos = lerDados();
    const index = jogos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Jogo não encontrado' });
    }

    jogos[index] = { id, jogo, genero, ano};
    salvarDados(jogos);
    res.json(jogos[index]);
});

app.delete('/jogos/:id', (req, res) => {
    const id = Number(req.params.id);
    const jogos = lerDados();
    const jogosRestantes = jogos.filter(p => p.id !== id);

    if (jogosRestantes.length === jogos.length) {
        return res.status(404).json({ erro: 'Jogo não encontrado' });
    }

    salvarDados(jogosRestantes);
    res.json({ mensagem: 'Jogo removido com sucesso' });
});

app.get('/', (req, res) => {
    res.send('API de jogos funcionando');
});

app.listen(3000, () => {
console.log('Servidor rodando em http://localhost:3000');
});