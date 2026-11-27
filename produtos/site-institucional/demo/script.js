const menuBtn = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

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
    alert("Formulario enviado com sucesso!");
    // IMPLEMENTAR A PARTE QUE VAI PARA O WHATSAPP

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
