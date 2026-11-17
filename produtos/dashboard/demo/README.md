# Demo do Grupo 3: Dashboard de dados

Aqui o grupo coloca o dashboard que construiu (por exemplo, no Google Sheets, Looker Studio ou Power BI) e os prints dele.

## 3 funcionalidades obrigatórias
1. **Gráficos** que resumem os dados (pelo menos 2 tipos diferentes).
2. **Filtros** que mudam o que os gráficos mostram (por exemplo, período ou categoria).
3. **Prints** do dashboard funcionando, salvos nesta pasta e usados na página do produto.

> Dica: se quiser que o botão "Abrir demo" da página do produto abra algo no site, crie um `index.html` aqui.

## Sobre a planilha

Os dados desta demo estão em `vendas.xlsx` (Excel, Power BI, pandas) e `vendas.csv` (pandas e JavaScript). Os dois arquivos têm os mesmos dados.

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
