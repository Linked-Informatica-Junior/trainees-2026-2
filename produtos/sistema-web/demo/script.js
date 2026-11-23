const form = document.querySelector("#form-agendamento");
const lista = document.querySelector("#lista-agendamentos");
const mensagemVazia = document.querySelector("#lista-vazia");
const agendamentos = [];

function mostrarAgendamentos() {
  lista.replaceChildren();
  mensagemVazia.hidden = agendamentos.length > 0;

  for (const agendamento of agendamentos) {
    const [ano, mes, dia] = agendamento.data.split("-");
    const item = document.createElement("li");

    item.textContent =
      `${dia}/${mes}/${ano} · ${agendamento.horario} — ` +
      `${agendamento.nome} · ${agendamento.servico}`;

    lista.append(item);
  }
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const campos = new FormData(form);
  const nome = campos.get("nome").trim();
  const servico = campos.get("servico");
  const data = campos.get("data");
  const horario = campos.get("horario");

  let erroencontrado = false;

  if (!nome) {
    const erronome = document.getElementById("erro-nome");
    erronome.innerText = "Preencha o campo nome!";
    form.elements.nome.focus();
    erroencontrado = true;
  }

  if (!servico) {
    const erroservico = document.getElementById("erro-servico");
    erroservico.innerText = "Preencha o campo serviço!";
    form.elements.servico.focus();
    erroencontrado = true;
  }

  if (!data) {
    const errodata = document.getElementById("erro-data");
    errodata.innerText = "Preencha o campo data!";
    form.elements.data.focus();
    erroencontrado = true;
  }

  if (!horario) {
    const errohorario = document.getElementById("erro-horario");
    errohorario.innerText = "Preencha o campo horario!";
    form.elements.horario.focus();
    erroencontrado = true;
  }

  const hoje = new Date().toLocaleDateString("en-CA");

  if (data && data < hoje) {
      const errodata = document.getElementById("erro-data");
      errodata.innerText = "Preencha o campo com uma data válida!";
      form.elements.data.focus();
      erroencontrado = true;
  }

  const agora = new Date();
  const horarioAtual =  `${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;

  if(data === hoje && horario && horario<=horarioAtual) {
    const errohorario = document.getElementById("erro-horario");
    errohorario.innerText = "Preencha o campo com um horario válido!";
    form.elements.horario.focus();
    erroencontrado = true;
  }

  if(erroencontrado){
    return;
  } 
  
  agendamentos.push({ nome, servico, data, horario });

  agendamentos.sort((a, b) => {
    return a.data.localeCompare(b.data) || a.horario.localeCompare(b.horario);
  });

  mostrarAgendamentos();
  form.reset();
});