const { NOME_PROJETO } = require("../config");

// Middleware global de log: nome do projeto/grupo, horário, método e rota (quesito 1).
function logGlobal(req, res, next) {
  const horario = new Date().toLocaleString("pt-BR");
  console.log(`[${NOME_PROJETO}] ${horario} | ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = logGlobal;
