const app = require("./app");
const { PORTA, NOME_PROJETO } = require("./config");

app.listen(PORTA, () => {
  console.log(`[${NOME_PROJETO}] Servidor rodando em http://localhost:${PORTA}`);
});
