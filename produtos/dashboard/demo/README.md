# Demo do Grupo 3: Dashboard de dados

> ## Esta demo deve ser feita em Python
> A análise e o dashboard são feitos em **Python** (por exemplo, pandas para os dados e matplotlib ou Plotly para os gráficos), de preferência em um notebook (Google Colab ou Jupyter). Não use Power BI, Looker Studio nem Google Sheets.
> O site não executa Python. O que aparece nele são os **prints**, o **HTML exportado** (o Plotly gera um) e o **link do notebook**.

Aqui o grupo coloca o código Python, o dashboard que construiu e os prints dele.

## 3 funcionalidades obrigatórias
1. **Gráficos feitos em Python** que resumem os dados (pelo menos 2 tipos diferentes).
2. **Filtros** que mudam o que os gráficos mostram (por exemplo, período ou categoria), também em Python.
3. **Prints** do dashboard funcionando, salvos nesta pasta e usados na página do produto.

> `index.html` e `style.css` já existem, vazios, para vocês não começarem do zero. O `index.html` é a página que abre no botão "Abrir demo". Coloquem nesta pasta o código Python (`.py` ou `.ipynb`) e os arquivos gerados.

## Sobre a planilha

Os dados desta demo estão em `vendas.xlsx` (Excel e pandas) e `vendas.csv` (pandas). Os dois arquivos têm os mesmos dados.

- **Negócio fictício:** Empório Sabor de Minas, loja de produtos mineiros em São João del-Rei.
- **Período:** junho a novembro de 2026.
- **Tamanho:** cerca de 800 linhas.

| Coluna | O que é |
|---|---|
| `id_venda` | Número de identificação da venda. |
| `data` | Dia em que a venda foi feita. |
| `produto` | Nome do produto vendido. |
| `categoria` | Tipo do produto: Padaria, Laticínios, Doces, Bebidas ou Mercearia. |
| `quantidade` | Quantas unidades (ou quilos) foram vendidas. |
| `preco_unitario` | Preço de uma unidade (ou de um quilo), em reais. |
| `valor_total` | Valor total da venda, em reais. |
| `forma_pagamento` | Como o cliente pagou: Pix, cartão de crédito, cartão de débito ou dinheiro. |

## Inconsistências na planilha

Certas colunas da planilha possuem alguns dados incompletos ou inconsistentes, comparando com outros dados do mesmo tipo. Os erros identificados são:

- **Formato de data errado:** Algumas datas possuem o formato DD/MM/AAAA, DD-MM-YY, em vez de AAAA-MM-DD, que é a norma da planilha
- **Informações incompletas:** As colunas "quantidade", "valor_total" e "forma_pagamento" possuem elementos sem informação
- **Escrita inconsistente:** Os nomes de alguns itens na coluna "produto" possuem escrita diferente, com destaque a capitalização

## Informações do Dashboard
- É um painel interativo que apresenta os dados da planilha de forma informativa
- Informações relevantes são apresentadas por meio de gráficos e estatísticas
- O objetivo é que o usuário consiga averiguar a situação do comércio com base nos dados apresentados
- Filtros são utilizados para permitir uma analise mais profunda das categorias dos produtos
