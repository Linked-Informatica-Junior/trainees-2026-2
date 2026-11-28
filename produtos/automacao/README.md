# Demo do Grupo 4: Automação

> ## Esta demo deve ser feita em Python
> A automação é um **script em Python** (por exemplo, usando pandas para ler e tratar a planilha). O site não executa Python: o que aparece nele são os **prints**, o **GIF** e o **link do notebook** (Google Colab) ou do código.

Aqui o grupo coloca o script de automação em Python, os prints e um GIF mostrando o resultado.

## 3 funcionalidades obrigatórias
1. **Script de automação em Python** (`.py` ou `.ipynb`) que executa uma tarefa repetitiva do começo ao fim.
2. **Prints** do antes e do depois (ou do passo a passo).
3. **GIF** curto mostrando a automação rodando, usado na página do produto.

> `index.html` e `style.css` já existem, vazios, para vocês não começarem do zero. Coloquem nesta pasta o script Python e os arquivos gerados. O `index.html` é a página que abre no botão "Abrir demo".

## Sobre a planilha

Os pedidos estão em `pedidos.xlsx` (Excel, pandas) e `pedidos.csv`. Os dois arquivos têm os mesmos dados.

- **Negócio fictício:** Marmitaria Sabor Caseiro, que entrega marmitas para empresas de São João del-Rei.
- **Período:** 10 dias úteis de novembro de 2026.
- **Tamanho:** cerca de 300 linhas.

| Coluna | O que é |
|---|---|
| `id_pedido` | Número de identificação do pedido. |
| `data` | Dia em que o pedido foi feito. |
| `cliente` | Nome da empresa que fez o pedido. |
| `produto` | Marmita, sobremesa ou bebida pedida. |
| `quantidade` | Quantas unidades foram pedidas. |
| `valor_unitario` | Preço de uma unidade, em reais. |
