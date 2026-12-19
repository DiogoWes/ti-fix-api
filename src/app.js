const express = require("express");
const cors = require("cors");
const path = require("path");
const logGlobal = require("./middlewares/logGlobal");

const app = express();

// Middlewares globais (quesito 1)
app.use(cors());
app.use(express.json());
app.use(logGlobal);

// Front-end simples (opcional)
app.use(express.static(path.join(__dirname, "..", "public")));

// Rotas
app.use("/reparos", require("./routes/reparos"));
app.use("/usuarios", require("./routes/usuarios"));
app.use("/login", require("./routes/login"));

// JSON inválido no corpo, rota inexistente e erros inesperados
app.use((req, res) => res.status(404).json({ erro: "Rota não encontrada." }));
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ erro: "JSON inválido no corpo da requisição." });
  console.error(err);
  res.status(500).json({ erro: "Erro interno do servidor." });
});

module.exports = app;
