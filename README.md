# 🍓 Celeste Golden Berry Tracker

Projeto desenvolvido em conjunto para as disciplinas **PTAS — Programação e Tecnologias para Aplicações Servidor** e **PTAC — Programação e Tecnologias para Aplicações Cliente**.

## Autor

Guilherme Henrique Marques Bastos ([@sddsBanjo](https://github.com/sddsBanjo/))

## Tema do projeto

Rastreador de progresso de **Golden Berries** no jogo *Celeste*, composto por uma API REST (backend, Node.js/Express) e uma aplicação web (frontend, React) que a consome.

## Resumo do problema

*Celeste* é um jogo de plataforma conhecido pela dificuldade e por um colecionável especial em cada capítulo: a Golden Berry, obtida ao concluir o capítulo inteiro sem morrer uma única vez. O jogo base não guarda nenhum histórico de tentativas: não é possível saber quantas mortes ou quanto tempo foram investidos em cada capítulo, nem acompanhar esse progresso em diferentes campanhas (jogo base, mods, speedruns, coletâneas como a Strawberry Jam).

O projeto resolve isso criando um sistema próprio de acompanhamento: o jogador registra cada sessão de jogo (capítulo, duração, mortes e se a Golden foi obtida), agrupadas em "playthroughs" (campanhas independentes), e a aplicação deriva estatísticas e um painel de progresso a partir desse histórico — algo que o jogo em si nunca ofereceu.

## Requisitos Funcionais

- **RF01** — Cadastrar, listar, editar e remover capítulos (chapters) de um catálogo, identificados por origem (jogo/mod), número e lado (A/B/C...).
- **RF02** — Filtrar o catálogo de capítulos por origem, lado e número.
- **RF03** — Cadastrar, listar, editar e remover playthroughs (campanhas de acompanhamento independentes).
- **RF04** — Associar capítulos do catálogo a uma playthrough específica, e remover essa associação.
- **RF05** — Listar os capítulos associados a uma playthrough, em ordem de capítulo/lado.
- **RF06** — Registrar sessões de jogo (data, duração, número de mortes e se a Golden foi obtida) vinculadas a um capítulo dentro de uma playthrough.
- **RF07** — Listar e consultar o histórico de sessões, com filtro por associação capítulo–playthrough.
- **RF08** — Remover um registro de sessão.
- **RF09** — Exibir, na aplicação cliente, um painel ("journal") com o status de Golden Berry (obtida ou não) de cada capítulo de uma playthrough, derivado do histórico de sessões.
- **RF10** — Exibir estatísticas derivadas do histórico (total de sessões, mortes, tempo jogado, Goldens obtidas, médias por sessão, entre outras), tanto por capítulo quanto por playthrough.
- **RF11** — Validar os dados de entrada em todas as operações de escrita, retornando mensagens de erro claras quando o formato for inválido ou o recurso referenciado não existir.

## Requisitos Não Funcionais

- **RNF01** — A comunicação entre cliente e servidor deve seguir o padrão REST, trocando dados em JSON.
- **RNF02** — O backend deve ser desenvolvido em Node.js com o framework Express, organizado em camadas (rotas, middlewares, controllers, repositórios).
- **RNF03** — O frontend deve ser desenvolvido em React, consumindo a API exclusivamente via HTTP.
- **RNF04** — A persistência de dados deve ser feita em um banco NoSQL (MongoDB).
- **RNF05** — O histórico de sessões deve ser preservado integralmente (sem exclusão automática ou agregação destrutiva), servindo de fonte única para o cálculo de estatísticas.
- **RNF06** — O código-fonte deve ser versionado em Git/GitHub, com commits atômicos seguindo o padrão Conventional Commits e desenvolvimento organizado em branches por funcionalidade.
- **RNF07** — A API deve responder com os códigos de status HTTP apropriados (200, 201, 204, 400, 404, 409) e corpo de erro padronizado para falhas de validação, recurso não encontrado e conflito.
- **RNF08** — A interface do frontend deve ser responsiva, funcionando em diferentes tamanhos de tela.

## Aplicação cliente (PTAC)

**Golden Berry Tracker** — gerencia capítulos de *Celeste* (e de mods), playthroughs e sessões de jogo, consumindo os recursos `/chapters`, `/playthroughs` e `/sessions` da API Express deste repositório.

- **Opção de API:** A — a API Express do PTAS, incluída na pasta [`backend/`](./backend) e persistida em MongoDB.
- **Base URL:** `http://localhost:2904/api` (configurável no frontend pela variável `VITE_API_URL`).
- **Stack:** Vite + React 18, JavaScript, CSS puro. Testes com Vitest, React Testing Library, jest-dom e jsdom.

### Telas

| Tela | O que faz |
|---|---|
| **Playthroughs** | Cadastra, edita, exclui e busca playthroughs. "Abrir" leva ao detalhe. |
| **Detalhe da playthrough** | Associa e remove capítulos, mostra o *journal* com o status da Golden Berry de cada capítulo e as estatísticas da playthrough. |
| **Sessões de um capítulo** | Registra, lista, detalha e exclui sessões, com estatísticas do capítulo. |
| **Capítulos** | CRUD completo do catálogo, filtros enviados à API (origem, lado, número) e busca no cliente por nome, identificador ou origem. |

### Campos usados (nomes reais da API)

| Recurso | Campos |
|---|---|
| Chapter | `id`, `identifier`, `name`, `origin`, `number`, `side`, `created_at` |
| Playthrough | `id`, `name`, `description`, `created_at` |
| Chapter de uma playthrough | campos do chapter + `playthrough_chapter_id` (id da associação) |
| Session | `id`, `playthrough_chapter_id`, `played_at`, `duration_seconds`, `deaths`, `completed`, `created_at` |

### Rotas consumidas

| Método | Rota | Onde é usada |
|---|---|---|
| GET | `/api/health` | Indicador "API online" no cabeçalho |
| GET | `/api/chapters?origin=&side=&number=` | Lista e filtros de capítulos; seletor de capítulos da playthrough |
| GET | `/api/chapters/:id` | Carrega o capítulo ao clicar em "Editar" |
| POST / PUT / DELETE | `/api/chapters` · `/api/chapters/:id` | Cadastrar, editar e excluir capítulos |
| GET | `/api/playthroughs` | Lista de playthroughs |
| GET | `/api/playthroughs/:id` | Cabeçalho do detalhe da playthrough |
| POST / PUT / DELETE | `/api/playthroughs` · `/api/playthroughs/:id` | Cadastrar, editar e excluir playthroughs |
| GET / POST | `/api/playthroughs/:id/chapters` | Listar e associar capítulos |
| DELETE | `/api/playthroughs/:id/chapters/:chapterId` | Remover associação |
| GET | `/api/sessions` · `/api/sessions?playthrough_chapter_id=` | Journal/estatísticas e sessões de um capítulo |
| GET | `/api/sessions/:id` | Botão "Detalhes" de uma sessão |
| POST / DELETE | `/api/sessions` · `/api/sessions/:id` | Registrar e excluir sessões |

A API devolve listas como arrays puros e erros como `{ error, details }`. O helper [`frontend/src/api.js`](./frontend/src/api.js) é o único arquivo que usa `fetch`: centraliza a base URL, o `Content-Type`, o `response.ok`, o tratamento de `204` e transforma respostas de erro em `ApiError` com mensagem amigável por status (400, 404, 409, 5xx) ou falha de rede.

## Estrutura do repositório

```text
celeste-golden-berry-tracker/
├── backend/     # API REST (PTAS) — Node.js, Express, MongoDB
├── frontend/    # Aplicação web (PTAC) — Vite + React 18
│   └── src/
│       ├── api.js        # helper de API (único lugar com fetch)
│       ├── App.jsx       # navegação entre as telas
│       ├── components/   # cartões, formulários, listas, busca, sessões
│       └── utils/        # funções puras (validação, busca, duração, estatísticas)
├── scripts/dev.js        # sobe MongoDB, API e frontend com um comando
└── README.md
```

## Documentação técnica

- [`backend/docs/api.md`](./backend/docs/api.md) — referência completa dos endpoints

## Como rodar

### Pré-requisitos

- Node.js 20+ e npm
- Docker Desktop aberto

O MongoDB não precisa ser instalado: o Docker Compose o inicia em um contêiner.

### Instalar e iniciar tudo

Na raiz do repositório:

```powershell
npm install
```

O `npm install` da raiz também instala as dependências de `backend/` e `frontend/`.

```powershell
npm run dev
```

Esse comando cria `backend/.env` a partir de `backend/.env.example` (se ainda não existir), inicia o MongoDB no Docker, a API em `http://localhost:2904/api` e o site em `http://localhost:5173`. `Ctrl+C` encerra a API e o site.

Para cadastrar os 25 capítulos do jogo base (1A a 9A) — pode ser executado mais de uma vez, sem duplicar:

```powershell
npm run seed
```

### Outros comandos

| Comando | O que faz |
|---|---|
| `npm run dev:api` | Só o MongoDB e a API |
| `npm run dev:web` | Só o site |
| `npm test` | Roda os testes do frontend |
| `npm run build` | Gera o build de produção do frontend |
| `npm run docker:down` | Para o MongoDB, preservando os dados |
| `npm run docker:reset` | Apaga o volume do MongoDB e todos os dados |

Para acompanhar os logs do MongoDB: `docker compose logs -f mongodb`. Também é possível conectar o MongoDB Compass em `mongodb://127.0.0.1:27017` (banco `celeste-gbt`).

## Testes

```powershell
npm test
```

São 22 testes com Vitest, todos em `frontend/src`:

- **Unidade (funções puras):** `utils/chapters.test.js` (validação, conversão e busca de capítulos), `utils/sessions.test.js` (duração, validação e payload de sessões, incluindo `toThrow` em `formatDuration`) e `utils/stats.test.js` (estatísticas e status da Golden).
- **Componente (React Testing Library):** `ChapterCard.test.jsx` (renderiza os campos e dispara "Editar") e `ChapterForm.test.jsx` (mensagem de validação sem chamar a API, envio do payload e modo edição).

Nenhum teste depende da rede.

## NoSQL vs SQL

Documento real da coleção `chapters`, como está guardado no MongoDB (consultado pelo `mongosh`):

```json
{
  "_id": { "$oid": "6b11c46e67829addba5ce908" },
  "id": 1,
  "identifier": "Celeste1A",
  "name": "Forsaken City",
  "origin": "Celeste",
  "number": 1,
  "side": "A",
  "created_at": "2026-12-03T19:35:10.559Z"
}
```

E a resposta da API para o mesmo documento (`GET /api/chapters/1`):

```json
{
  "id": 1,
  "identifier": "Celeste1A",
  "name": "Forsaken City",
  "origin": "Celeste",
  "number": 1,
  "side": "A",
  "created_at": "2026-12-03T19:35:10.559Z"
}
```

No MongoDB, um **documento** é um registro no formato de um objeto JSON (cada capítulo, playthrough ou sessão), e uma **coleção** é o conjunto de documentos do mesmo tipo — aqui, `chapters`, `playthroughs`, `playthrough_chapters` e `sessions`, equivalentes às tabelas de um banco SQL, mas sem esquema rígido. Todo documento recebe automaticamente o `_id`, um ObjectId de 24 caracteres hexadecimais gerado pelo próprio banco a partir de um timestamp, e não um número sequencial. Em bancos SQL (e no JSONPlaceholder), o identificador costuma ser um inteiro auto-incrementado (`1, 2, 3…`). Esta API guarda os dois: o `_id` fica interno ao banco, e o campo numérico `id` é gerado por um contador na coleção `counters`, para manter URLs curtas como `/api/chapters/1`; por isso o repositório remove o `_id` antes de responder. As ligações entre entidades são feitas por referência numérica (`playthrough_chapter_id`, `chapter_id`), já que o MongoDB não tem `JOIN` como o SQL.
