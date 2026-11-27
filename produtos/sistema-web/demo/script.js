const form = document.querySelector("#form-agendamento");
const lista = document.querySelector("#lista-agendamentos");
const mensagemVazia = document.querySelector("#lista-vazia");
const avisoHorario = document.querySelector("#aviso-horario");
const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
const erronome = document.getElementById("erro-nome");
const erroservico = document.getElementById("erro-servico");
const errodata = document.getElementById("erro-data");
const errohorario = document.getElementById("erro-horario");
const campoNome = document.getElementById("nome");
const campoServico = document.getElementById("servico");
const campoData = document.getElementById("data");
const campoHorario = document.getElementById("horario");

function salvarAgendamentos() {
 localStorage.setItem("agendamentos", JSON.stringify(agendamentos));    
}

function mostrarAgendamentos() {
  lista.replaceChildren();
  mensagemVazia.hidden = agendamentos.length > 0;

  for (const agendamento of agendamentos) {
    const [ano, mes, dia] = agendamento.data.split("-");
    const item = document.createElement("li");

    item.textContent =
      `${dia}/${mes}/${ano} · ${agendamento.horario} — ` +
      `${agendamento.nome} · ${agendamento.servico}`;

    

    const botaoCancelar = document.createElement("button");
    botaoCancelar.type = "button";
    botaoCancelar.textContent = "Cancelar";

    botaoCancelar.addEventListener("click", () => {
      const indice = agendamentos.indexOf(agendamento);

      if (indice >= 0) {
        agendamentos.splice(indice, 1);
        salvarAgendamentos();
        mostrarAgendamentos();
      }
    });

    item.append(" ", botaoCancelar);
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
  let primeiroCampoInvalido = null;

  if (!nome) {
    erronome.innerText = "Preencha o campo nome!";
    primeiroCampoInvalido ??= campoNome;
    erroencontrado = true;
  }

  if (!servico) {
    erroservico.innerText = "Preencha o campo serviço!";
    primeiroCampoInvalido ??= campoServico;
    erroencontrado = true;
  }

  if (!data) {
    errodata.innerText = "Preencha o campo data!";
    primeiroCampoInvalido ??= campoData;
    erroencontrado = true;
  }

  if (!horario) {
    errohorario.innerText = "Preencha o campo horario!";
    primeiroCampoInvalido ??= campoHorario;
    erroencontrado = true;
  }

  const hoje = new Date().toLocaleDateString("en-CA");

  if (data && data < hoje) {
      errodata.innerText = "Preencha o campo com uma data válida!";
      primeiroCampoInvalido ??= campoData;
      erroencontrado = true;
  }

  const agora = new Date();
  const horarioAtual =  `${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;

  if(data === hoje && horario && horario<=horarioAtual) {
    errohorario.innerText = "Preencha o campo com um horario válido!";
    primeiroCampoInvalido ??= campoHorario;
    erroencontrado = true;
  }

  if(erroencontrado){
    primeiroCampoInvalido.focus();
    return;
  } 
  
  const horarioOcupado = agendamentos.some((agendamento) => {
    return agendamento.data === data && agendamento.horario === horario;
  });

  if (horarioOcupado) {
    avisoHorario.textContent = "Esse horário já está ocupado. Escolha outro.";
    avisoHorario.hidden = false;
    form.elements.horario.focus();
    return;
  }

  avisoHorario.hidden = true;

  agendamentos.push({ nome, servico, data, horario });

  agendamentos.sort((a, b) => {
    return a.data.localeCompare(b.data) || a.horario.localeCompare(b.horario);
  });

  salvarAgendamentos();
  mostrarAgendamentos();
  form.reset();
});

campoNome.addEventListener("input", () => {
  erronome.innerText = "";
});

campoServico.addEventListener("change", () => {
  erroservico.innerText = "";
});

campoData.addEventListener("input", () => {
  errodata.innerText = "";
});

campoHorario.addEventListener("input", () => {
  errohorario.innerText = "";
});

mostrarAgendamentos();