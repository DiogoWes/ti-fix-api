const { TIPOS_EQUIPAMENTO } = require("../config");

// REGRA DE NEGÓCIO DO TEMA 1: a assistência só atende os tipos de equipamento da lista.
function validarTipoEquipamento(req, res, next) {
  const tipo = String((req.body || {}).tipoEquipamento ?? "").trim().toLowerCase();

  if (!TIPOS_EQUIPAMENTO.includes(tipo)) {
    return res.status(400).json({
      erro: `Tipo de equipamento não atendido. Tipos aceitos: ${TIPOS_EQUIPAMENTO.join(", ")}.`,
    });
  }

  req.body.tipoEquipamento = tipo;
  next();
}

module.exports = validarTipoEquipamento;
