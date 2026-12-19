# TI Fix - Assistência Técnica (API)

Atividade Final de **Desenvolvimento WEB** - UEPB, Curso de Tecnologia em Análise e Desenvolvimento de Sistemas (CCBSA - Campus V).
Professor: Prof. Dr. Gabriel de Sá.

## Tema

**Assistência técnica de computadores e eletrônicos (TI Fix).** O recurso principal é o catálogo de **reparos** (serviços oferecidos), salvo em `data/reparos.json`.

Campos do reparo: `id`, `nome`, `preco` e os **campos específicos do tema**:

| Campo | Descrição |
|---|---|
| `tipoEquipamento` | `notebook`, `desktop`, `celular` ou `impressora` |
| `garantiaDias` | Garantia do serviço, de 0 a 365 dias |

## Integrantes

> Preencher com o nome completo de **todos** os integrantes (até 6). Todos precisam estar em `data/usuarios.json` (veja "Como cadastrar os integrantes").

1. Diogo Wesley Queiroga Ugulino
2. (nome completo do integrante 2)
3. (nome completo do integrante 3)

## Tecnologias

Node.js + Express (CommonJS), `cors`, dados em arquivos JSON na pasta `data/`. Sem banco de dados.

## Como rodar

Requisito: Node.js 18 ou superior.

```bash
npm install
npm start
```

O servidor sobe em `http://localhost:3000` (mude com a variável `PORT`). A página `http://localhost:3000` abre um front-end simples para listar, cadastrar e excluir serviços e fazer login.

Para rodar os testes automáticos (usam uma cópia temporária dos JSONs, então não alteram `data/`):

```bash
npm test
```

## Rotas e middlewares

Middlewares globais em todas as rotas: `cors`, `express.json()` e **log global** (`src/middlewares/logGlobal.js`), que imprime no terminal o **nome do projeto/grupo**, o horário, o método e a rota. O nome do grupo fica em `src/config.js` (`NOME_PROJETO`).

| Rota | Middleware(s) | Respostas |
|---|---|---|
| `GET /reparos` | `verificarArquivo` | 200 / 500 (arquivo não existe) |
| `GET /reparos/:id` | `validarId` | 200 / 404 / 400 |
| `POST /reparos` | `validarReparo` (nome preenchido e preço > 0) + `validarTipoEquipamento` + `validarGarantia` (**regras do tema**) | 201 / 400 |
| `PUT /reparos/:id` | `validarId` + `validarReparo` + `validarTipoEquipamento` + `validarGarantia` | 200 / 404 / 400 |
| `DELETE /reparos/:id` | `validarId` | 204 / 404 / 400 |
| `POST /usuarios` | `validarUsuario` (campos obrigatórios e `@` no e-mail) | 201 / 409 (e-mail duplicado) / 400 |
| `POST /login` | `validarLogin` (email e senha obrigatórios) | 200 (sem expor a senha) / 401 / 400 |

**Regras de negócio do tema:**
- `validarTipoEquipamento`: a assistência só atende notebook, desktop, celular e impressora.
- `validarGarantia`: a garantia deve ser um número inteiro entre 0 e 365 dias.

As senhas **não** ficam em texto puro: o campo `senha` do `usuarios.json` guarda o hash (`salt:hash`, algoritmo scrypt do próprio Node).

## Como cadastrar os integrantes

Com o servidor rodando, envie um `POST /usuarios` para cada integrante (modelo em `requests.http`):

```json
{ "nome": "Nome Completo", "email": "email@exemplo.com", "senha": "uma-senha" }
```

O `data/usuarios.json` já vem com o integrante 1 (login de teste: `diogo@exemplo.com` / `senha123`). Depois de cadastrar os demais, faça commit do `data/usuarios.json` atualizado.

## Prints de testes

Na pasta [`prints/`](prints/): log do terminal com o nome do grupo, sucessos (200/201/204), bloqueios por middleware (400, incluindo os do tema), e-mail duplicado (409) e login inválido (401).

## Estrutura

```
data/            reparos.json, usuarios.json
src/
  app.js         middlewares globais e rotas
  server.js      sobe o servidor
  config.js      nome do projeto/grupo e regras do tema
  middlewares/   logGlobal, verificarArquivo, validarId, validarReparo,
                 validarTipoEquipamento, validarGarantia, validarUsuario, validarLogin
  routes/        reparos, usuarios, login
  utils/         storage (leitura/escrita dos JSONs), senha (hash)
public/          front-end simples
tests/           testes automáticos
```
