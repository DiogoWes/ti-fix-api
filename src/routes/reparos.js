const express = require("express");
const { ler, salvar, proximoId } = require("../utils/storage");
const verificarArquivo = require("../middlewares/verificarArquivo");
const validarId = require("../middlewares/validarId");
const validarReparo = require("../middlewares/validarReparo");
const validarTipoEquipamento = require("../middlewares/validarTipoEquipamento");
const validarGarantia = require("../middlewares/validarGarantia");

const ARQUIVO = "reparos.json";
const router = express.Router();

// Validação padrão + regras de negócio do tema (usadas no POST e no PUT).
const validacoesDoItem = [validarReparo, validarTipoEquipamento, validarGarantia];

// Quesito 2 - listagem
router.get("/", verificarArquivo(ARQUIVO), (req, res) => {
  res.status(200).json(ler(ARQUIVO));
});

// Quesito 3 - busca por ID
router.get("/:id", validarId, (req, res) => {
  const reparo = ler(ARQUIVO).find((item) => item.id === req.idNumerico);
  if (!reparo) return res.status(404).json({ erro: "Reparo não encontrado." });
  res.status(200).json(reparo);
});

// Quesito 4 - cadastro
router.post("/", validacoesDoItem, (req, res) => {
  const reparos = ler(ARQUIVO);
  const { nome, preco, tipoEquipamento, garantiaDias } = req.body;
  const novo = { id: proximoId(reparos), nome, preco, tipoEquipamento, garantiaDias };
  reparos.push(novo);
  salvar(ARQUIVO, reparos);
  res.status(201).json(novo);
});

// Quesito 5 - edição
router.put("/:id", validarId, validacoesDoItem, (req, res) => {
  const reparos = ler(ARQUIVO);
  const indice = reparos.findIndex((item) => item.id === req.idNumerico);
  if (indice === -1) return res.status(404).json({ erro: "Reparo não encontrado." });

  const { nome, preco, tipoEquipamento, garantiaDias } = req.body;
  reparos[indice] = { id: req.idNumerico, nome, preco, tipoEquipamento, garantiaDias };
  salvar(ARQUIVO, reparos);
  res.status(200).json(reparos[indice]);
});

// Quesito 6 - exclusão
router.delete("/:id", validarId, (req, res) => {
  const reparos = ler(ARQUIVO);
  const indice = reparos.findIndex((item) => item.id === req.idNumerico);
  if (indice === -1) return res.status(404).json({ erro: "Reparo não encontrado." });

  reparos.splice(indice, 1);
  salvar(ARQUIVO, reparos);
  res.status(204).send();
});

module.exports = router;
