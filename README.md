# Vitrine Linked

Site publicado: https://linked-informatica-junior.github.io/trainees-2026-2/

Site-catálogo com os produtos que a **Linked** (empresa júnior de computação da UFSJ) vende.
Cada grupo de trainees constrói a página de um produto.

O site é feito só com **HTML, CSS e JavaScript**. Não precisa instalar nada.
A exceção são as demos dos grupos 3 e 4 (Dashboard e Automação): elas são feitas em **Python** e entram no site como prints, GIFs, HTML exportado ou link para o notebook.

## Quem mexe em qual pasta

| Grupo | Produto | Pasta | Demo feita em |
|-------|---------|-------|---------------|
| 1 | Site institucional / Landing page | `produtos/site-institucional/` | HTML, CSS e JavaScript |
| 2 | Sistema web sob medida | `produtos/sistema-web/` | HTML, CSS e JavaScript |
| 3 | Dashboard de dados | `produtos/dashboard/` | **Python** |
| 4 | Automação | `produtos/automacao/` | **Python** |

**Trabalhe só dentro da pasta do seu grupo.** Assim não há conflito com os outros grupos.
Cada pasta tem `index.html` (a página do produto) e `demo/` (o que o grupo constrói).
O primeiro PR de todo mundo é adicionar seu card em `equipe.html`.

**Quer um modelo do resultado final?** Veja o exemplo pronto em `produtos/exemplo-cardapio-digital/` (página do produto + demo funcionando). Ele não é um dos 4 produtos: é só uma referência, não editem.

O design de referência das demos dos grupos 1 e 2 está em [`design/README.md`](design/README.md).

## Como editar sem instalar nada
1. Abra o repositório no GitHub.
2. Aperte a tecla **`.`** (ponto). Abre o editor web (github.dev).
3. Edite os arquivos e use o menu de controle de código-fonte (ícone de ramificação) para fazer o commit.

## Como ver o site no seu computador
- Dê um duplo clique no `index.html`, **ou**
- No VS Code, instale a extensão **Live Server** e clique em "Go Live".

## Fluxo de trabalho
`card no Trello → branch → PR → revisão → merge`

1. Pegue um card no Trello.
2. Crie uma branch com o nome `grupoX/descricao-curta`. Exemplo: `grupo3/secao-o-que-e`.
3. Faça suas mudanças e abra um Pull Request (o formulário já vem com os campos).
4. Peça revisão.
5. Depois de aprovado, o PR é mergeado.

**Regra: ninguém faz merge do próprio PR.**

## Mensagens de commit (Conventional Commits)
Toda vez que você salva uma alteração (commit), escreve uma mensagem curta dizendo o que mudou. Usamos um padrão para essas mensagens ficarem fáceis de ler:

```
tipo: descrição curta no presente
```

Os tipos que vamos usar:

| Tipo | Quando usar | Exemplo |
|------|-------------|---------|
| `feat` | Algo novo (seção, página, funcionalidade) | `feat: adiciona seção "O que é" do dashboard` |
| `fix` | Correção de erro | `fix: corrige botão que saía da tela no celular` |
| `docs` | Só texto ou documentação (README, comentários) | `docs: atualiza instruções da demo` |
| `style` | Visual, sem mudar o comportamento (cores, espaços) | `style: aumenta espaço entre os cards` |
| `refactor` | Reorganizar o código sem mudar o resultado | `refactor: simplifica função do carrinho` |

Regras simples:
- Escreva em **minúsculas**, sem ponto final.
- Descreva **uma coisa por commit**. Mudou duas coisas? Faça dois commits.
- Seja específico: `feat: adiciona carrossel de depoimentos` é melhor que `feat: muda coisas`.
- No github.dev, a mensagem vai na caixa "Mensagem" do menu de controle de código-fonte, antes de clicar em **Commit**.

## Como testar a responsividade
1. Abra a página no navegador e aperte **F12**.
2. Clique no ícone de celular/tablet (modo responsivo).
3. Teste nas larguras **375px** (celular), **768px** (tablet) e **1280px** (desktop).
4. Confira que nada fica cortado e que não aparece barra de rolagem horizontal.

## Publicação
O site é publicado pelo GitHub Pages a partir da branch `main`.
