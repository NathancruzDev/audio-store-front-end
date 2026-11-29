
# Front-end E-commerce Minimalista com Checkout Stripe Elements do back end [Projeto Backend](https://github.com/NathancruzDev/audio-store-back-end)

> Este projeto consiste na interface web de uma plataforma de e-commerce desenvolvida em **React**, inspirada no design minimalista e de alta performance do *Vercel Commerce*. A proposta surgiu da necessidade de oferecer uma experiência de compra fluida e responsiva, integrando a navegação de catálogo, carrinho lateral interativo e autenticação JWT a um checkout transparente e seguro utilizando o **Stripe Elements**.
>
> A aplicação foi estruturada com gerenciamento de estado global via Context API (`AuthContext` e `CartContext`) e roteamento protegido. **Diante desse cenário, o front-end foi projetado com dois pilares principais: primeiro, garantir uma interface limpa, escura e descentralizada em módulos CSS dedicados por componente; segundo, realizar a comunicação segura com a API Spring Boot para autenticação, preenchimento automático de endereço via CEP e processamento de pagamentos em tempo real com Cartão de Crédito ou PIX.**


---

## ✨ Funcionalidades

### 🛍️ Vitrine e Carrinho Interativo

- ✅ Catálogo responsivo em grid com filtro dinâmico por categorias
- ✅ Carrinho lateral deslizante (`CartDrawer`) com atualização de quantidades e remoção de itens
- ✅ Cálculo automático de subtotal e total em tempo real via Context API

---

### 🔐 Autenticação, Cadastro e Busca de CEP

- ✅ Tela unificada de Login e Cadastro de novos clientes
- ✅ Integração com a API **ViaCEP** para preenchimento automático de rua, bairro, cidade e estado
- ✅ Armazenamento e envio automático de token JWT nas requisições via interceptors do **Axios**

---

### 💳 Checkout Transparente com Stripe Elements

- ✅ Seleção entre **Cartão de Crédito** e **PIX** no formato de teste do Stripe
- ✅ Criação dinâmica de sessão de pagamento (`clientSecret`) junto ao back-end
- ✅ Renderização nativa e segura do `<PaymentElement />` oficial do Stripe

---

### 🛡️ Área do Cliente e Painel Administrativo

- ✅ Página **Meus Pedidos** para acompanhamento do status de pagamento do usuário logado
- ✅ Rota protegida (`AdminRoute`) e barra de ferramentas exclusiva para administradores
- ✅ **Painel Administrativo** com busca em tempo real para consulta de usuários e relatório geral de pedidos

---

### 🛠️ Ferramentas Utilizadas no Projeto

- React 19 + Vite
- React Router DOM
- Axios
- Stripe.js & React Stripe.js (`@stripe/react-stripe-js`)
- Lucide React (Ícones)
- CSS3 Modularizado por Componente
- Nginx + Docker

---

## Executando o Projeto com Docker (ou Localmente)

O projeto pode ser executado em container utilizando Docker + Nginx ou diretamente em modo de desenvolvimento via Vite.

#### Pré-requisitos

- Docker instalado (ou Node.js 20+ para execução local)
- Back-end da aplicação rodando na porta `8081`

---

### 🚀 Passo a passo (com Docker)

```bash
# 1. Clonar o repositório
git clone [https://github.com/NathancruzDev/front-end-commerce](https://github.com/NathancruzDev/front-end-commerce)

# 2. Acessar a pasta do projeto
cd front-end-commerce

# 3. Configurar a chave pública do Stripe a partir do modelo
cp .env.example .env
# Edite o arquivo .env inserindo sua VITE_STRIPE_PUBLIC_KEY (pk_test_...)

# 4. Buildar a imagem e subir o container
docker build -t front-end-commerce .
docker run -p 5173:80 front-end-commerce

# 5. Acessar no navegador:
http://localhost:5173
