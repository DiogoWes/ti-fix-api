const fs = require("fs");
const { caminho } = require("../utils/storage");

// Retorna 500 se o arquivo JSON não existir no disco (quesito 2).
function verificarArquivo(nomeArquivo) {
  return (req, res, next) => {
    if (!fs.existsSync(caminho(nomeArquivo))) {
      return res.status(500).json({ erro: `Arquivo de dados "${nomeArquivo}" não encontrado no servidor.` });
    }
    next();
  };
}

module.exports = verificarArquivo;
