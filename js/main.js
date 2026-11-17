// Menu hambúrguer da Vitrine (só aparece no celular).
// Ao clicar no botão ☰, mostramos ou escondemos o menu.

// 1. Pegamos os dois elementos da página
var botao = document.querySelector(".menu-toggle");
var menu = document.querySelector(".menu");

// 2. Quando clicar no botão...
botao.addEventListener("click", function () {
  // ...liga/desliga a classe "aberto" (o CSS faz o menu aparecer)
  var aberto = menu.classList.toggle("aberto");

  // Avisa leitores de tela se o menu está aberto ou fechado
  botao.setAttribute("aria-expanded", aberto);
});
