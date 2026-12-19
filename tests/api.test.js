const { test, before, after } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");

// Os testes usam uma cópia temporária da pasta data/, para não alterar os dados reais.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tifix-"));
for (const f of ["reparos.json", "usuarios.json"]) fs.copyFileSync(path.join(__dirname, "..", "data", f), path.join(tmp, f));
process.env.DATA_DIR = tmp;
const app = require("../src/app");

let server, base;
before(() => new Promise((ok) => { server = app.listen(0, () => { base = `http://localhost:${server.address().port}`; ok(); }); }));
after(() => new Promise((ok) => server.close(ok)));

const req = async (metodo, rota, corpo) => {
  const r = await fetch(base + rota, { method: metodo, headers: { "Content-Type": "application/json" }, body: corpo ? JSON.stringify(corpo) : undefined });
  const texto = await r.text();
  return { status: r.status, corpo: texto ? JSON.parse(texto) : null };
};
const reparoOk = { nome: "Instalação de SSD", preco: 200, tipoEquipamento: "notebook", garantiaDias: 60 };

test("2) GET /reparos lista tudo (200)", async () => {
  const r = await req("GET", "/reparos");
  assert.equal(r.status, 200);
  assert.ok(r.corpo.length >= 2);
});
test("2) verificarArquivo retorna 500 se o arquivo não existe", async () => {
  fs.renameSync(path.join(tmp, "reparos.json"), path.join(tmp, "reparos.bak"));
  const r = await req("GET", "/reparos");
  fs.renameSync(path.join(tmp, "reparos.bak"), path.join(tmp, "reparos.json"));
  assert.equal(r.status, 500);
});
test("3) GET /reparos/:id (200, 404 e 400 por validarId)", async () => {
  assert.equal((await req("GET", "/reparos/1")).status, 200);
  assert.equal((await req("GET", "/reparos/999")).status, 404);
  assert.equal((await req("GET", "/reparos/abc")).status, 400);
});
test("4) POST /reparos cria com id automático (201) e bloqueia com 400", async () => {
  const ok = await req("POST", "/reparos", reparoOk);
  assert.equal(ok.status, 201);
  assert.equal(ok.corpo.id, 5);
  assert.equal((await req("POST", "/reparos", { ...reparoOk, nome: "  " })).status, 400);
  assert.equal((await req("POST", "/reparos", { ...reparoOk, preco: 0 })).status, 400);
  assert.equal((await req("POST", "/reparos", { ...reparoOk, tipoEquipamento: "geladeira" })).status, 400);
  assert.equal((await req("POST", "/reparos", { ...reparoOk, garantiaDias: 400 })).status, 400);
  assert.equal((await req("POST", "/reparos", { ...reparoOk, garantiaDias: -1 })).status, 400);
});
test("4) o item cadastrado foi salvo no JSON", async () => {
  const salvo = JSON.parse(fs.readFileSync(path.join(tmp, "reparos.json"), "utf-8"));
  assert.ok(salvo.some((i) => i.nome === "Instalação de SSD"));
});
test("5) PUT /reparos/:id (200, 404, 400)", async () => {
  const ok = await req("PUT", "/reparos/1", { ...reparoOk, nome: "Formatação completa" });
  assert.equal(ok.status, 200);
  assert.equal(ok.corpo.id, 1);
  assert.equal((await req("PUT", "/reparos/999", reparoOk)).status, 404);
  assert.equal((await req("PUT", "/reparos/x", reparoOk)).status, 400);
  assert.equal((await req("PUT", "/reparos/1", { ...reparoOk, tipoEquipamento: "tv" })).status, 400);
});
test("6) DELETE /reparos/:id (204, 404, 400)", async () => {
  assert.equal((await req("DELETE", "/reparos/2")).status, 204);
  assert.equal((await req("DELETE", "/reparos/2")).status, 404);
  assert.equal((await req("DELETE", "/reparos/abc")).status, 400);
});
test("7) POST /usuarios: 201, 409 (e-mail duplicado) e 400", async () => {
  const novo = { nome: "Maria Teste", email: "maria@exemplo.com", senha: "abc123" };
  const ok = await req("POST", "/usuarios", novo);
  assert.equal(ok.status, 201);
  assert.equal(ok.corpo.senha, undefined);
  assert.equal((await req("POST", "/usuarios", novo)).status, 409);
  assert.equal((await req("POST", "/usuarios", { ...novo, email: "MARIA@exemplo.com" })).status, 409);
  assert.equal((await req("POST", "/usuarios", { nome: "x", email: "semarroba", senha: "1" })).status, 400);
  assert.equal((await req("POST", "/usuarios", { nome: "x", email: "a@b.com" })).status, 400);
  const salvo = JSON.parse(fs.readFileSync(path.join(tmp, "usuarios.json"), "utf-8"));
  assert.notEqual(salvo.find((u) => u.email === "maria@exemplo.com").senha, "abc123");
});
test("8) POST /login: 200 sem expor a senha, 401 e 400", async () => {
  const ok = await req("POST", "/login", { email: "diogo@exemplo.com", senha: "senha123" });
  assert.equal(ok.status, 200);
  assert.equal(ok.corpo.usuario.senha, undefined);
  assert.equal((await req("POST", "/login", { email: "diogo@exemplo.com", senha: "errada" })).status, 401);
  assert.equal((await req("POST", "/login", { email: "naoexiste@x.com", senha: "123" })).status, 401);
  assert.equal((await req("POST", "/login", { email: "diogo@exemplo.com" })).status, 400);
});
test("JSON malformado devolve 400", async () => {
  const r = await fetch(base + "/reparos", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{ruim" });
  assert.equal(r.status, 400);
});
