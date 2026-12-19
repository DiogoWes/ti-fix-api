// Senhas nunca ficam em texto puro no usuarios.json: guardamos "salt:hash" (scrypt, do próprio Node).
const crypto = require("crypto");

function gerarHash(senha) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(senha, salt, 32).toString("hex");
  return `${salt}:${hash}`;
}

function conferir(senha, guardado) {
  const [salt, hash] = String(guardado).split(":");
  if (!salt || !hash) return false;
  const calculado = crypto.scryptSync(senha, salt, 32);
  const esperado = Buffer.from(hash, "hex");
  return esperado.length === calculado.length && crypto.timingSafeEqual(calculado, esperado);
}

module.exports = { gerarHash, conferir };
