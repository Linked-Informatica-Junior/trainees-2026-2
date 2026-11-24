const form = document.querySelector("#form-agendamento");
const lista = document.querySelector("#lista-agendamentos");
const mensagemVazia = document.querySelector("#lista-vazia");
const avisoHorario = document.querySelector("#aviso-horario");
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

    

    const botaoCancelar = document.createElement("button");
    botaoCancelar.type = "button";
    botaoCancelar.textContent = "Cancelar";

    botaoCancelar.addEventListener("click", () => {
      const indice = agendamentos.indexOf(agendamento);

      if (indice >= 0) {
        agendamentos.splice(indice, 1);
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

  if (!nome) {
    alert("Informe seu nome.");
    form.elements.nome.focus();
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

  mostrarAgendamentos();
  form.reset();
});