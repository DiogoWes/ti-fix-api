// Exige email e senha no corpo da requisição (quesito 8).
function validarLogin(req, res, next) {
  const { email, senha } = req.body || {};
  if (typeof email !== "string" || email.trim() === "" || typeof senha !== "string" || senha === "") {
    return res.status(400).json({ erro: "Informe 'email' e 'senha' para fazer login." });
  }
  req.body.email = email.trim().toLowerCase();
  next();
}

module.exports = validarLogin;
