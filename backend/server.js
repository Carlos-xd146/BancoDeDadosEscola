const basicAuth = require("express-basic-auth");


const express = require("express");
const { DatabaseSync } = require("node:sqlite")

const app = express();
app.use(express.json());
app.use(express.static("public"));

const db = new DatabaseSync("../AlunoArthur.db");

app.listen(3000, () => console.log("API no ar:  http://localhost:3000"))

app.use(basicAuth({ users: {admin: "1234"} }));

app.get("/cidades", (req,res) => {
    const rows = db.prepare("SELECT id, nome FROM cidades ORDER BY nome").all();
    res.json(rows);
});

app.get("/alunos", (req, res) => {
    const rows = db.prepare(`
            SELECT alunos.id, alunos.nome, alunos.cidade_id, cidades.nome AS cidade
            FROM alunos
            JOIN cidades ON alunos.cidade_id = cidades.id
            ORDER BY alunos.nome
        `).all();
        res.json(rows);
});

app.post("/alunos", (req, res) => {
    const { nome, cidade_id, nota } = req.body;

    db.prepare(
        "INSERT INTO alunos (nome, cidade_id, nota) VALUES (?,?,?)"
    ).run(nome, cidade_id, nota);

    res.status(201).json({ ok: true });
});