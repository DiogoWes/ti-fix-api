// Validação padrão dos campos obrigatórios: nome preenchido e preço > 0 (quesitos 4 e 5).
function validarReparo(req, res, next) {
  const { nome, preco } = req.body || {};

  if (typeof nome !== "string" || nome.trim() === "") {
    return res.status(400).json({ erro: "O campo 'nome' é obrigatório e não pode ficar vazio." });
  }

  const valor = typeof preco === "string" ? Number(preco.replace(",", ".")) : preco;
  if (typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0) {
    return res.status(400).json({ erro: "O campo 'preco' é obrigatório e deve ser um número maior que zero." });
  }

  req.body.nome = nome.trim();
  req.body.preco = valor;
  next();
}

module.exports = validarReparo;
