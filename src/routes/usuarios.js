const express = require("express");
const { ler, salvar, proximoId } = require("../utils/storage");
const { gerarHash } = require("../utils/senha");
const validarUsuario = require("../middlewares/validarUsuario");

const ARQUIVO = "usuarios.json";
const router = express.Router();

// Quesito 7 - cadastro de usuários
router.post("/", validarUsuario, (req, res) => {
  const usuarios = ler(ARQUIVO);
  const { nome, email, senha } = req.body;

  if (usuarios.some((u) => u.email === email)) {
    return res.status(409).json({ erro: "Já existe um usuário cadastrado com esse e-mail." });
  }

  const novo = { id: proximoId(usuarios), nome, email, senha: gerarHash(senha) };
  usuarios.push(novo);
  salvar(ARQUIVO, usuarios);
  res.status(201).json({ id: novo.id, nome: novo.nome, email: novo.email });
});

module.exports = router;
