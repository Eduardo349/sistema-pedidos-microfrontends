# 🍽️ Sistema de Pedidos - Micro Frontends

## 📖 Sobre o Projeto

Este projeto foi desenvolvido com o objetivo de aplicar os conceitos de *Micro Frontends* utilizando *React* e *Webpack Module Federation*.

A aplicação simula um sistema de pedidos dividido em múltiplos micros independentes, integrados por meio de uma aplicação container.


## 🏗️ Arquitetura

O sistema é dividido em três aplicações independentes:

### 🧩 1. Container
Aplicação principal responsável por importar e integrar os micros via Module Federation.

Porta padrão: 3000


### 🍕 2. Micro Cardápio
Responsável por exibir a lista de pratos disponíveis para pedido.

Funcionalidades:
- Listagem de pratos
- Nome e descrição
- Botão "Adicionar ao pedido"
- Disparo de evento global para comunicação

Porta padrão: 3001


### 🛒 3. Micro Pedido
Responsável por exibir os itens adicionados ao pedido.

Funcionalidades:
- Escuta evento global
- Atualiza lista de itens dinamicamente

Porta padrão: 3002


## 🔄 Comunicação entre Micros

A comunicação entre o Micro Cardápio e o Micro Pedido é feita através de *eventos globais do navegador*:

### 📤 Envio (Cardápio)

```js
window.dispatchEvent(
  new CustomEvent("adicionar-pedido", { detail: prato })
);

### 📤 Executa (Pedido)

window.addEventListener("adicionar-pedido", handler);

Essa abordagem mantém os micros independentes, sem compartilhamento direto de estado.


🛠️ Tecnologias Utilizadas

React
Next.js
Webpack Module Federation
JavaScript


▶️ Como Executar o Projeto


1️⃣ Instalar dependências

Execute dentro de cada pasta:

     npm install


2️⃣ Rodar os Micros

Micro Cardápio

    npm run dev -- -p 3001

Acesse: 

    http//localhost:3001

Micro Pedido 

    npm run dev -- -p 3002

Acesse: 

    http//localhost:3002


3️⃣ Rodar o Container

    npm run dev 

Acesse: 

    http//localhost:3000


📦 Estrutura de Pastas

    microfrontends/
    │
    ├── container/
    ├── micro-cardapio/
    └── micro-pedido/

Cada aplicação possui seu próprio:

package.json

next.config.mjs

estrutura de componentes


🎯 Objetivo Acadêmico

Este projeto tem como finalidade demonstrar:

Separação de responsabilidades

Arquitetura distribuída

Integração dinâmica entre aplicações

Comunicação desacoplada entre micros

