// Bloqueia IDs que não sejam numéricos com 400 (quesitos 3, 5 e 6).
function validarId(req, res, next) {
  if (!/^\d+$/.test(req.params.id)) {
    return res.status(400).json({ erro: "ID inválido: informe um número inteiro." });
  }
  req.idNumerico = Number(req.params.id);
  next();
}

module.exports = validarId;
