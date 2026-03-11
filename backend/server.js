const express = require("express");
const cors = require("cors");
const db = require("./database");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

/*servir arquivos do front-end
app.use(express.static(path.join(__dirname, "../front-end")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../front-end/index.html"));
});*/

// teste
app.get("/teste", (req, res) => {
  res.send("API funcionando");
});

// salvar pedido
app.post("/pedido", (req, res) => {
  const { name, phone, address, payment, obs, items, total } = req.body;

  const itensString = JSON.stringify(items);

  db.run(
    `INSERT INTO pedidos
(nome, telefone, endereco, pagamento, obs, itens, total)
VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, phone, address, payment, obs, JSON.stringify(items), total],

    function (err) {
      if (err) {
        return res.status(500).json({ erro: err.message });
      }

      res.json({ id: this.lastID });
    },
  );
});

// listar pedidos
app.get("/pedidos", (req, res) => {
  db.all("SELECT * FROM pedidos", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }

    res.json(rows);
  });
});
app.delete("/limpar-pedidos", (req, res) => {
    db.run("DELETE FROM pedidos", function (err) {
      if (err) {
        return res.status(500).json({ erro: err.message });
      }
      res.json({ message: "Pedidos limpos!" });
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});