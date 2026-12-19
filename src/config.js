const path = require("path");

module.exports = {
  // Nome do projeto/grupo exibido no log global (quesito 1).
  NOME_PROJETO: "TI Fix - Assistência Técnica (Grupo ADS)",
  PORTA: process.env.PORT || 3000,
  DATA_DIR: process.env.DATA_DIR || path.join(__dirname, "..", "data"),
  // Valores aceitos pelo middleware exclusivo do tema.
  TIPOS_EQUIPAMENTO: ["notebook", "desktop", "celular", "impressora"],
  GARANTIA_MAXIMA_DIAS: 365,
};
