const express = require("express");
const { ler } = require("../utils/storage");
const { conferir } = require("../utils/senha");
const validarLogin = require("../middlewares/validarLogin");

const router = express.Router();

// Quesito 8 - login (a senha nunca é devolvida)
router.post("/", validarLogin, (req, res) => {
  const { email, senha } = req.body;
  const usuario = ler("usuarios.json").find((u) => u.email === email);

  if (!usuario || !conferir(senha, usuario.senha)) {
    return res.status(401).json({ erro: "E-mail ou senha incorretos." });
  }
  res.status(200).json({ mensagem: "Login realizado com sucesso.", usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email } });
});

module.exports = router;
