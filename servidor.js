require('dotenv').config();
const express = require('express');
const path = require('path');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'views')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let clientPromise = null;

async function getDb() {
    const url = process.env.MONGO_URI;
    if (!url) {
        throw new Error('Variável de ambiente MONGO_URI não configurada.');
    }

    if (!clientPromise) {
        const client = new MongoClient(url);
        clientPromise = client.connect().catch((err) => {
            clientPromise = null;
            throw err;
        });
    }

    const connectedClient = await clientPromise;
    return connectedClient.db('DataBase');
}

const viewsDir = path.join(__dirname, 'views');

app.get('/', (req, res) => {
    res.sendFile('home.html', { root: viewsDir, dotfiles: 'allow' });
});

app.get(['/home', '/home.html'], (req, res) => {
    res.sendFile('home.html', { root: viewsDir, dotfiles: 'allow' });
});

app.get(['/agendamentos', '/agendamentos.html'], (req, res) => {
    res.sendFile('agendamentos.html', { root: viewsDir, dotfiles: 'allow' });
});

app.get(['/sobre', '/sobre.html'], (req, res) => {
    res.sendFile('sobre.html', { root: viewsDir, dotfiles: 'allow' });
});

app.get(['/autores', '/autores.html'], (req, res) => {
    res.sendFile('autores.html', { root: viewsDir, dotfiles: 'allow' });
});

app.post('/cadastrar_aulas', async (req, res) => {
    try {
        const dbo = await getDb();
        const { usuario, cpf, horario } = req.body;
        const colecao = dbo.collection('Agendamentos');

        const vagasOcupadas = await colecao.countDocuments({ horario: horario });
        if (vagasOcupadas >= 4) {
            return res.send('Turma cheia! Este horário já atingiu o limite de 4 alunos.');
        }

        const jaAgendado = await colecao.findOne({ cpf: cpf, horario: horario });
        if (jaAgendado) {
            return res.send('Você já possui um agendamento para este horário!');
        }

        await colecao.insertOne({ usuario, cpf, horario: horario });
        res.send('Aula agendada com sucesso!');
    } catch (erro) {
        console.error('Erro ao processar agendamento:', erro);
        res.status(500).send('Erro ao processar o agendamento no servidor.');
    }
});

if (require.main === module) {
    if (process.env.MONGO_URI) {
        getDb()
            .then(() => console.log('Conectado ao MongoDB com sucesso!'))
            .catch((err) => console.error('Erro ao conectar ao MongoDB:', err));
    }
    app.listen(PORT, () => {
        console.log(`============= Servidor rodando em http://localhost:${PORT} 😁 =============`);
    });
}

module.exports = app;
