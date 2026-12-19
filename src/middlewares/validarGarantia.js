const { GARANTIA_MAXIMA_DIAS } = require("../config");

// REGRA DE NEGÓCIO DO TEMA 2: a garantia do serviço vai de 0 a 365 dias (número inteiro).
function validarGarantia(req, res, next) {
  const { garantiaDias } = req.body || {};
  const dias = typeof garantiaDias === "string" && garantiaDias.trim() !== "" ? Number(garantiaDias) : garantiaDias;

  if (!Number.isInteger(dias) || dias < 0 || dias > GARANTIA_MAXIMA_DIAS) {
    return res.status(400).json({
      erro: `Garantia inválida: 'garantiaDias' deve ser um número inteiro de 0 a ${GARANTIA_MAXIMA_DIAS}.`,
    });
  }

  req.body.garantiaDias = dias;
  next();
}

module.exports = validarGarantia;
