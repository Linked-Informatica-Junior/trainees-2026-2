# Filtro por produto do dashboard (Grupo 3).
# Lê a planilha já tratada e gera uma página com:
#   - o ticket médio;
#   - o gráfico de faturamento por mês;
#   - o gráfico dos 10 produtos que mais faturaram.
# O menu no topo escolhe o produto e atualiza tudo. "Todos" volta ao geral.
#
# Como rodar (dentro desta pasta): python filtro.py

from pathlib import Path

import pandas as pd
import plotly.graph_objects as go
from plotly.subplots import make_subplots

PASTA = Path(__file__).parent
ENTRADA = PASTA / "vendas_tratado.csv"
SAIDA = PASTA / "filtro_produto.html"

TODOS = "Todos"
VERMELHO = "#891F2A"  # mesma cor do css/style.css
CINZA = "#D9C7C9"  # barras que não são o produto escolhido
MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]


def carregar_vendas():
    """Lê a planilha tratada com a coluna data já como data de verdade."""
    return pd.read_csv(ENTRADA, parse_dates=["data"])


def faturamento_por_mes(vendas):
    """Tabela com um mês por linha e um produto por coluna, mais a coluna Todos."""
    mes = vendas["data"].dt.to_period("M")
    # fill_value=0: produto que não vendeu no mês aparece como 0, e não some do gráfico
    tabela = vendas.pivot_table(
        index=mes, columns="produto", values="valor_total", aggfunc="sum", fill_value=0
    )
    tabela.insert(0, TODOS, tabela.sum(axis=1))
    return tabela.round(2)


def ticket_medio(vendas):
    """Ticket médio = faturamento / número de vendas. Um valor por produto, mais Todos."""
    por_produto = vendas.groupby("produto")["valor_total"].agg(["sum", "count"])
    tickets = por_produto["sum"] / por_produto["count"]
    tickets[TODOS] = vendas["valor_total"].sum() / len(vendas)
    return tickets.round(2)


def top10_produtos(vendas):
    """Os 10 produtos com maior faturamento, do maior para o menor."""
    total = vendas.groupby("produto")["valor_total"].sum()
    return total.sort_values(ascending=False).head(10).round(2)


def em_reais(valor):
    """44.39 -> "R$ 44,39" """
    return "R$ " + f"{valor:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def texto_ticket(produto, tickets):
    return f"Ticket médio: <b>{em_reais(tickets[produto])}</b>"


def cores_top10(produto, top10):
    """Todas vermelhas em Todos. Com um produto escolhido, só ele fica vermelho."""
    return [VERMELHO if produto in (TODOS, nome) else CINZA for nome in top10.index]


def criar_figura(tabela, tickets, top10):
    # O mês vira texto ("jun/26"), assim cada barra fica em cima do mês certo
    meses = [f"{MESES[m.month - 1]}/{m.year % 100}" for m in tabela.index]

    figura = make_subplots(
        rows=2,
        cols=1,
        subplot_titles=("Faturamento por mês", "Top 10 produtos por faturamento"),
        vertical_spacing=0.16,
    )
    figura.add_trace(
        go.Bar(
            x=meses,
            y=tabela[TODOS].tolist(),
            marker_color=VERMELHO,
            hovertemplate="%{x}: R$ %{y:,.2f}<extra></extra>",
        ),
        row=1,
        col=1,
    )
    figura.add_trace(
        go.Bar(
            x=top10.index.tolist(),
            y=top10.tolist(),
            marker_color=cores_top10(TODOS, top10),
            hovertemplate="%{x}: R$ %{y:,.2f}<extra></extra>",
        ),
        row=2,
        col=1,
    )

    # Um botão por opção do menu. Cada um troca:
    #   - os valores do gráfico por mês (gráfico 0);
    #   - as cores do top 10, destacando o produto escolhido (gráfico 1);
    #   - o texto do ticket médio.
    botoes = []
    for produto in tabela.columns:
        botoes.append(
            dict(
                label=produto,
                method="update",
                args=[
                    {
                        "y": [tabela[produto].tolist(), top10.tolist()],
                        "marker.color": [VERMELHO, cores_top10(produto, top10)],
                    },
                    {"annotations[2].text": texto_ticket(produto, tickets), "yaxis.autorange": True},
                    [0, 1],
                ],
            )
        )

    # annotations[0] e [1] são os títulos dos gráficos; a [2] é o ticket médio
    figura.add_annotation(
        text=texto_ticket(TODOS, tickets),
        xref="paper",
        yref="paper",
        x=0,
        y=1,
        xanchor="left",
        yanchor="bottom",
        yshift=40,
        showarrow=False,
        font=dict(size=16, color=VERMELHO),
    )

    figura.update_layout(
        height=1000,
        showlegend=False,
        separators=",.",  # 1.234,56
        font_family="Inter, Arial, sans-serif",
        plot_bgcolor="#FAF7F7",
        margin=dict(t=140, l=20, r=20, b=40),
        updatemenus=[
            dict(buttons=botoes, active=0, x=0, xanchor="left", y=1, yanchor="bottom", pad_b=75)
        ],
    )
    figura.update_yaxes(title_text="Faturamento (R$)", rangemode="tozero", tickformat=",.0f", row=1, col=1)
    figura.update_yaxes(title_text="Faturamento (R$)", rangemode="tozero", tickformat=",.0f", row=2, col=1)
    figura.update_xaxes(tickangle=-45, automargin=True, row=2, col=1)
    return figura


def main():
    vendas = carregar_vendas()
    figura = criar_figura(faturamento_por_mes(vendas), ticket_medio(vendas), top10_produtos(vendas))
    figura.write_html(
        SAIDA,
        include_plotlyjs="cdn",
        config={"responsive": True, "displayModeBar": False},
    )
    print("Página gerada:", SAIDA.name)


if __name__ == "__main__":
    main()
