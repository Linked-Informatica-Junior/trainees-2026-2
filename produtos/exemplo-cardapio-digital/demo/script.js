// Cardápio digital: filtro por categoria, carrinho e total.
// Escrito de forma simples: variáveis, funções e eventos de clique.

// ---------- 1. DADOS ----------
// Lista dos produtos do cardápio. Para adicionar um item, copie uma linha.
var produtos = [
  { id: 1, nome: "Pizza Margherita", preco: 42.0, categoria: "Pizzas" },
  { id: 2, nome: "Pizza Calabresa", preco: 45.0, categoria: "Pizzas" },
  { id: 3, nome: "Pizza Quatro Queijos", preco: 52.0, categoria: "Pizzas" },
  { id: 4, nome: "Refrigerante 2L", preco: 12.0, categoria: "Bebidas" },
  { id: 5, nome: "Suco de laranja", preco: 8.0, categoria: "Bebidas" },
  { id: 6, nome: "Pudim", preco: 10.0, categoria: "Sobremesas" },
  { id: 7, nome: "Brownie com sorvete", preco: 16.0, categoria: "Sobremesas" }
];

var categorias = ["Todos", "Pizzas", "Bebidas", "Sobremesas"];

// O carrinho guarda: id do produto -> quantidade. Exemplo: { 1: 2, 4: 1 }
var carrinho = {};

// Categoria que está escolhida no filtro agora
var categoriaAtual = "Todos";

// ---------- 2. PEGAR OS ELEMENTOS DA PÁGINA ----------
var divFiltros = document.getElementById("filtros");
var divProdutos = document.getElementById("produtos");
var listaCarrinho = document.getElementById("itens-carrinho");
var textoVazio = document.getElementById("carrinho-vazio");
var textoTotal = document.getElementById("total");
var botaoLimpar = document.getElementById("limpar");

// ---------- 3. FUNÇÕES AUXILIARES ----------
// Transforma 42 em "R$ 42,00"
function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// Procura um produto pelo id
function acharProduto(id) {
  for (var i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      return produtos[i];
    }
  }
}

// ---------- 4. FUNCIONALIDADE 1: FILTRO POR CATEGORIA ----------
function mostrarFiltros() {
  divFiltros.innerHTML = "";

  for (var i = 0; i < categorias.length; i++) {
    var nome = categorias[i];
    var botao = document.createElement("button");
    botao.textContent = nome;

    // O botão da categoria atual recebe a classe "ativo" (fica vermelho)
    if (nome === categoriaAtual) {
      botao.className = "ativo";
    }

    // Guardamos o nome da categoria no próprio botão
    botao.setAttribute("data-categoria", nome);
    divFiltros.appendChild(botao);
  }
}

// Quando clicar em um botão de filtro...
divFiltros.addEventListener("click", function (evento) {
  var categoria = evento.target.getAttribute("data-categoria");
  if (categoria) {
    categoriaAtual = categoria;
    mostrarFiltros();
    mostrarProdutos();
  }
});

function mostrarProdutos() {
  divProdutos.innerHTML = "";

  for (var i = 0; i < produtos.length; i++) {
    var p = produtos[i];

    // Pula os produtos que não são da categoria escolhida
    if (categoriaAtual !== "Todos" && p.categoria !== categoriaAtual) {
      continue;
    }

    var card = document.createElement("div");
    card.className = "produto";
    card.innerHTML =
      "<div><h3>" + p.nome + "</h3><p>" + formatarPreco(p.preco) + "</p></div>" +
      '<button data-id="' + p.id + '" data-acao="adicionar">Adicionar</button>';
    divProdutos.appendChild(card);
  }
}

// ---------- 5. FUNCIONALIDADE 2: CARRINHO ----------
// Clique em "Adicionar" na lista de produtos
divProdutos.addEventListener("click", function (evento) {
  var id = evento.target.getAttribute("data-id");
  if (id) {
    id = Number(id); // o atributo vem como texto; convertemos para número
    carrinho[id] = (carrinho[id] || 0) + 1; // soma 1 (ou começa em 1)
    mostrarCarrinho();
  }
});

// Cliques nos botões + e − dentro do carrinho
listaCarrinho.addEventListener("click", function (evento) {
  var id = Number(evento.target.getAttribute("data-id"));
  var acao = evento.target.getAttribute("data-acao");

  if (acao === "mais") {
    carrinho[id] = carrinho[id] + 1;
  } else if (acao === "menos") {
    carrinho[id] = carrinho[id] - 1;
    if (carrinho[id] === 0) {
      delete carrinho[id]; // zerou: tira do carrinho
    }
  }
  mostrarCarrinho();
});

botaoLimpar.addEventListener("click", function () {
  carrinho = {};
  mostrarCarrinho();
});

// Desenha o carrinho na tela e calcula o total (funcionalidade 3)
function mostrarCarrinho() {
  listaCarrinho.innerHTML = "";
  var total = 0;
  var temItem = false;

  for (var id in carrinho) {
    temItem = true;
    var produto = acharProduto(Number(id));
    var quantidade = carrinho[id];

    // FUNCIONALIDADE 3: total = preço x quantidade, somado item por item
    total = total + produto.preco * quantidade;

    var linha = document.createElement("li");
    linha.innerHTML =
      "<span>" + produto.nome + "</span>" +
      '<span class="quantidade">' +
      '<button data-id="' + id + '" data-acao="menos">−</button>' +
      "<span>" + quantidade + "</span>" +
      '<button data-id="' + id + '" data-acao="mais">+</button>' +
      "</span>";
    listaCarrinho.appendChild(linha);
  }

  // Mostra "Nenhum item ainda" só quando o carrinho está vazio
  textoVazio.style.display = temItem ? "none" : "block";
  textoTotal.textContent = formatarPreco(total);
}

// ---------- 6. COMEÇAR ----------
// Ao abrir a página, desenhamos tudo uma vez
mostrarFiltros();
mostrarProdutos();
mostrarCarrinho();
