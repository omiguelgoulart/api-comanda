# 🍽️ Comandas API

API REST para gerenciamento de comandas de restaurante.  
Inclui criação/fechamento de comanda, inclusão/remoção de itens e controle de pedidos, usando **Express + Prisma + PostgreSQL**.

---

## 📂 Estrutura

```
/BACKCOMANDAS
├─ middlewares/
├─ prisma/
│  ├─ migrations/
│  ├─ schema.prisma
│  └─ seed.ts
├─ routes/
│  ├─ comanda.ts
│  ├─ itemComanda.ts
│  └─ pedido.ts
├─ .env
├─ index.ts         # entrypoint do servidor
├─ package.json
├─ tsconfig.json
└─ README.md
```

> Observação: os caminhos abaixo assumem que cada arquivo em `routes/` registra suas rotas com um prefixo equivalente (`/comandas`, `/itens-comanda`, `/pedidos`). Se o seu projeto usar outro prefixo, ajuste os exemplos.

---

## 🛠️ Tecnologias

- **Node.js + Express**
- **TypeScript**
- **Prisma ORM**
- **PostgreSQL**
- **Dotenv**

---

## ⚙️ Configuração

1. **Instalar dependências**
    ```bash
    npm install
    ```

2. **Variáveis de ambiente (`.env`):**
    ```
    DATABASE_URL="postgresql://usuario:senha@localhost:5432/comandas"
    PORT=3003
    ```

3. **Prisma**
    ```bash
    npx prisma generate
    npx prisma migrate dev
    # (opcional) popular base:
    npx ts-node prisma/seed.ts
    ```

4. **Rodar o servidor**
    ```bash
    # desenvolvimento (ex.: ts-node-dev)
    npm run dev
    # ou build + start
    npm run build && npm start
    ```
    Servidor: http://localhost:${PORT} (padrão: 3003)

---

## 🔌 Endpoints

### 🧾 Comandas (`routes/comanda.ts`)

- `POST /comandas` – cria comanda  
  **Body:**
  ```json
  { "numero": 123 }
  ```
- `GET /comandas` – lista comandas
- `GET /comandas/:id` – detalhes + itens
- `PATCH /comandas/:id/fechar` – fecha comanda (status = FECHADA)
- `DELETE /comandas/:id` – (se aplicável) remove comanda sem itens/aberta

---

### 🧩 Itens da Comanda (`routes/itemComanda.ts`)

- `POST /comandas/:id/itens` – adiciona item à comanda  
  **Body:**
  ```json
  { "codigo": 101, "quantidade": 2, "precoUnit": 19.9 }
  ```
- `GET /comandas/:id/itens` – lista itens da comanda
- `PATCH /comandas/:id/itens/:itemId` – atualiza quantidade/preço
- `DELETE /comandas/:id/itens/:itemId` – remove item

> Se o arquivo expõe como `/itens-comanda`, ajuste o prefixo nos exemplos.

---

### 📦 Pedidos (`routes/pedido.ts`)

- `POST /pedidos` – (opcional) cria pedido vinculado à comanda
- `GET /pedidos` – lista pedidos
- `GET /pedidos/:id` – detalhe
- `PATCH /pedidos/:id` – atualiza (ex.: status)
- `DELETE /pedidos/:id` – remove

> Em alguns modelos, “pedido” é o agrupador dos itens da comanda. Adeque aos seus nomes de tabela (ex.: `pedido_itens`).

---