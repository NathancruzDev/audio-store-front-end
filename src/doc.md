src/
├── api/
│   └── api.js                  # Configura o Axios e injeta o Token JWT automaticamente
├── context/
│   ├── AuthContext.jsx         # Guarda o usuário logado, token, login() e logout()
│   └── CartContext.jsx         # Guarda os itens do carrinho e abre/fecha a gaveta lateral
├── components/
│   ├── Navbar.jsx              # Barra superior (Logo, Login/Pedidos e botão do Carrinho)
│   ├── ProductCard.jsx         # Card minimalista estilo Vercel Commerce
│   ├── CartDrawer.jsx          # Gaveta lateral que desliza da direita com o carrinho
│   └── StripeCheckoutForm.jsx  # Formulário oficial do Stripe que recebe o clientSecret
├── pages/
│   ├── Home.jsx                # Vitrine principal com a grade de produtos
│   ├── Login.jsx               # Tela de Login e Cadastro (/auth/login e /auth/register)
│   ├── Checkout.jsx            # Tela de pagamento que chama /api/payments/checkout
│   └── MyOrders.jsx            # Histórico de pedidos do usuário (/auth/my-requests)
├── App.jsx                     # Gerencia as rotas e envolve tudo nos Contextos
└── main.jsx                    # Ponto de entrada do React