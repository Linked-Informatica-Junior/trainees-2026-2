# Design de referência das demos

Arquivo no Figma: **[Vitrine Linked – Demos](https://www.figma.com/design/O5DmXlsq2RUEyWrOzZHpdh)**

Site publicado: https://linked-informatica-junior.github.io/trainees-2026-2/

Duas páginas, cada uma com um frame **Desktop (1280px)** e um **Mobile (375px)**:
- **Grupo 1 – Landing page** (Padaria Grão Dourado)
- **Grupo 2 – Sistema** (Barbearia Navalha)

O layout é só uma referência visual. Imagens aparecem como retângulos cinza com o rótulo "Imagem".
Abaixo, o que o desenho estático **não** mostra:

## Grupo 1: Landing page
- **Menu:** no celular, o ☰ abre e fecha uma lista de links. Clicar em um link rola suavemente até a seção e fecha o menu.
- **Formulário:** ao enviar, abre o WhatsApp (`wa.me`) com nome, e-mail, telefone e mensagem já escritos. Campo vazio mostra erro e não envia.
- **Carrossel:** as setas ‹ › trocam o depoimento. Os pontinhos indicam qual está ativo (o amarelo).

## Grupo 2: Sistema de agendamento
- **Enviar o formulário:** se algum campo estiver vazio, ele ganha borda vermelha e mensagem de erro. Se estiver tudo certo, o agendamento entra na lista.
- **Horário ocupado:** se já existir agendamento na mesma data e hora, aparece o aviso vermelho acima do formulário e nada é salvo.
- **Lista:** fica ordenada por data e hora. "Cancelar" remove o item.
- **Lista vazia:** quando não há agendamentos, aparece a mensagem "Nenhum agendamento ainda".
