const menuBtn = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Carrossel - Constantes e Variáveis
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const items = document.querySelectorAll(".item");
const list = document.querySelector(".list");
//Bolinha do carrossel
const dots = document.querySelectorAll(".dot");

let active = 0;
const total = items.length;
let timer;
// Funções do Carrossel
function reiniciarTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    update(1);
  }, 10000);
}
function update(direction) {
  document.querySelector(".item.active1").classList.remove("active1");
  //Responsável pela animação de ir para o próximo
  if (direction > 0) {
    active += 1;

    if (active == total) {
      active = 0;
    }
    //Responsável pela animação de ir para o anterior
  } else if (direction < 0) {
    active -= 1;

    if (active < 0) {
      active = total - 1;
      //Truque para chegar no último item da lista
    }
  }
  //Adicionar a classe Active para poder aparecer o proximo ou anterior
  items[active].classList.add("active1");
  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  dots[active].classList.add("active");
  reiniciarTimer();
}

prevButton.addEventListener("click", () => {
  update(-1);
});

nextButton.addEventListener("click", () => {
  update(1);
});
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const index = Number(dot.dataset.index);

    document.querySelector(".item.active1").classList.remove("active1");
    active = index;
    items[active].classList.add("active1");
    dots.forEach((d) => {
      d.classList.remove("active");
    });
    dots[active].classList.add("active");
    reiniciarTimer();
  });
});

reiniciarTimer();

// Abrir e fechar o menu ao clicar no botão
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  navMenu.classList.toggle("active");

  const aberto = menuBtn.classList.contains("active");

  menuBtn.setAttribute("aria-expanded", aberto);
  menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

// Fechar o menu ao clicar em um link
const links = navMenu.querySelectorAll("a");

links.forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    navMenu.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menu");
  });
});

// VALIDAÇÃO do FORMULÁRIO

const form = document.querySelector(".formContact");
const nomeInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const telInput = document.getElementById("tel");
const msgInput = document.getElementById("msg");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let formularioValido = true;

  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();
  const tel = telInput.value.trim();
  const msg = msgInput.value.trim();

  if (nome === "") {
    mostrarErro(nomeInput, "Por favor, preencha seu nome.");
    formularioValido = false;
  } else {
    limpaErro(nomeInput);
  }

  if (msg === "") {
    mostrarErro(msgInput, "Por favor, escreva sua mensagem.");
    formularioValido = false;
  } else {
    limpaErro(msgInput);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    mostrarErro(emailInput, "Por favor, preencha seu e-mail.");
    formularioValido = false;
  } else if (!emailRegex.test(email)) {
    mostrarErro(emailInput, "Digite um e-mail válido (ex: voce@email.com).");
    formularioValido = false;
  } else {
    limpaErro(emailInput);
  }

  const apenasDigitos = tel.replace(/\D/g, "");

  if (tel === "") {
    mostrarErro(telInput, "Por favor, preencha seu telefone.");
    formularioValido = false;
  } else if (apenasDigitos.length !== 11) {
    mostrarErro(telInput, "Digite um telefone válido com DDD (11 dígitos).");
    formularioValido = false;
  } else {
    limpaErro(telInput);
  }

  if (formularioValido) {
    const numeroWhatsApp = "5531989551196";

    const textoMensagem = `Olá! Meu nome é ${nome}.\nE-mail: ${email}\nTelefone: ${tel}\nMensagem: ${msg}`;

    const mensagemCodificada = encodeURIComponent(textoMensagem);

    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;

    window.open(urlWhatsApp, "_blank");
    form.reset();
  }
});

function mostrarErro(input, mensagem) {
  const box = input.parentElement;
  const spanErro = box.querySelector(".error-msg");

  spanErro.textContent = mensagem;
  input.classList.add("input-error");
}

function limpaErro(input) {
  const box = input.parentElement;
  const spanErro = box.querySelector(".error-msg");

  spanErro.textContent = "";
  input.classList.remove("input-error");
}
