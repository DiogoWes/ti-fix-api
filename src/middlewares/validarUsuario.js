// Campos obrigatórios e "@" no e-mail (quesito 7).
function validarUsuario(req, res, next) {
  const { nome, email, senha } = req.body || {};
  const vazio = (v) => typeof v !== "string" || v.trim() === "";

  if (vazio(nome) || vazio(email) || vazio(senha)) {
    return res.status(400).json({ erro: "Os campos 'nome', 'email' e 'senha' são obrigatórios." });
  }
  if (!email.includes("@")) {
    return res.status(400).json({ erro: "E-mail inválido: faltou o '@'." });
  }

  req.body.nome = nome.trim();
  req.body.email = email.trim().toLowerCase();
  next();
}

module.exports = validarUsuario;
