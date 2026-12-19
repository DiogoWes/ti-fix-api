const fs = require("fs");
const path = require("path");
const { DATA_DIR } = require("../config");

function caminho(nomeArquivo) {
  return path.join(DATA_DIR, nomeArquivo);
}

function ler(nomeArquivo) {
  return JSON.parse(fs.readFileSync(caminho(nomeArquivo), "utf-8"));
}

function salvar(nomeArquivo, dados) {
  fs.writeFileSync(caminho(nomeArquivo), JSON.stringify(dados, null, 2) + "\n", "utf-8");
}

function proximoId(lista) {
  return lista.length === 0 ? 1 : Math.max(...lista.map((item) => item.id)) + 1;
}

module.exports = { caminho, ler, salvar, proximoId };
