const express = require("express");
const app = express();

app.use(express.json());

let papelaria = [
  {
    id: 1,
    material: "Caderno inteligente",
    preco: 174.95,
    Categoria: "Escolar",
    Cor: "Azul",
  },
  {
    id: 2,
    material: "Borracha Tub",
    preco: 3.85,
    Categoria: "Escolar",
    Cor: "Branca",
  },
  {
    id: 3,
    material: "KIT Canetinha",
    preco: 140.4,
    Categoria: "Colorir",
    Cor: "Colorido",
  },
  {
    id: 4,
    material: "Caneta Crown",
    preco: 109.9,
    Categoria: "Escritório",
    Cor: "Preta",
  },
  {
    id: 5,
    material: "Caneta Touch",
    preco: 300.9,
    Categoria: "Escritorio ",
    Cor: "Preta",
  },
];

app.get("/", (req, res) => {
  res.json({ mensagem: "API de pessoas funcionando" });
});

app.get("/papelaria", (req, res) => {
  res.json(papelaria);
});

app.get("/papelaria/:id", (req, res) => {
  const id = parseInt(req.params.id);
  console.log("ID :", id);

  const itensEncontrado = papelaria.find((p) => p.id === id);
  console.log("ITENS :", papelaria);
  if (!itensEncontrado) {
    return res
      .status(404)
      .json({
        status: 404,
        erro: "NOT_FOUND",
        message: "Informações não encontradas. ",
      });
  }

  res.json(itensEncontrado);
});

app.put("/papelaria/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const itensEncontrados = papelaria.find((p) => p.id === id);

  if (!itensEncontrados) {
    return res
      .status(404)
      .json({
        status: 404,
        erro: "NOT_FOUND",
        message: "Informações não encontradas. ",
      });
  }

  if (!itensEncontrados) return res.status.json({ papelaria });

  const novoItem = req.body;

  console.log("NOVO ITEM:", novoItem);
  itensEncontrados.material = novoItem.material || itensEncontrados.material
  itensEncontrados.preco = novoItem.preco || itensEncontrados.preco
  itensEncontrados.Categoria = novoItem.Categoria || itensEncontrados.Categoria
  itensEncontrados.Cor = novoItem.Cor || itensEncontrados.Cor

  res.json(itensEncontrados);
});

app.delete("/papelaria/:id", (req, res) => {
  const id = parseInt(req.params.id);
  console.log("ID :", id);

  const itemEncontrado = papelaria.find((p) => p.id === id);
  console.log("ITEM:", papelaria);
  if (!itemEncontrado) {
    return res
      .status(404)
      .json({
        status: 404,
        erro: "NOT_FOUND",
        message: "Informações não encontradas. ",
      });
  }

  papelaria.splice(id -1, 1);
  console.log("ITEM :", papelaria);
  res.json(papelaria);
});

app.post("/papelaria", (req, res) => {
  const { material, preco, categoria } = req.body;
  const novoItem = {
    id: papelaria.length + 1,
    material,
    preco,
    categoria,
  };

  console.log("NOVO ITEM:", novoItem);
  papelaria.push(novoItem);
  res.status(201).json(novoItem);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT} `);
});
