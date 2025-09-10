const express = require("express");
const app = express();

app.use(express.json());

//criar um array chamado "pessoas"
//banco de dados local
let pessoas = [
  { id: 1, nome: "maria", idade: 14, animalfavorito: "coelho" },
  { id: 2, nome: "eduarda", idade: 13, animalfavorito: "girafa" },
  { id: 3, nome: "laura", idade: 14, animalfavorito: "gato" },
  { id: 4, nome: "gabi", idade: 21, animalfavorito: "cachorro" },
  { id: 5, nome: "ana laura", idade: 14, animalfavorito: "pantera" },
];

//API do tipo GET rota = 'http://localhost:3000/'
app.get("/", (req, res) => {
  res.json({ mensagem: "API de pessoas funcionando" });
});

//API do tipo GET rota = 'http://localhost:3000/pessoas
app.get("/pessoas", (req, res) => {
  res.json(pessoas);
});

//API  tipo post(adicionar dados)
app.post("/pessoas", (req, res) => {
  const { nome, idade, animalfavorito } = req.body;
  const novaPessoa = {
    id: pessoas.length + 1,
    nome,
    idade,
    animalfavorito,
  };
  console.log("Novos dados:", novaPessoa);
  pessoas.push(novaPessoa);
  res.status(201).json(novaPessoa); //Código de criação com sucesso
});

//API do tipo GeT para buscar um pessoas só por ID
//Rota:http://localhost:3000/pessoas/
app.get ("/pessoas/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) {
        return res.status(404).json({ mensagem: "Pessoa não encontrada" });
    }

    res.json(pessoa);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT} `);
});


//npm i express
//node index.js
