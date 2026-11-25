# Filtro por produto do dashboard (Grupo 3).
# Lê a planilha já tratada e gera uma página com o gráfico de faturamento
# mensal e um menu para escolher o produto.
#
# Como rodar (dentro desta pasta): python filtro.py

from pathlib import Path

import pandas as pd
import plotly.graph_objects as go

PASTA = Path(__file__).parent
ENTRADA = PASTA / "vendas_tratado.csv"
SAIDA = PASTA / "filtro_produto.html"

TODOS = "Todos"
VERMELHO = "#891F2A"  # mesma cor do css/style.css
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


def criar_figura(tabela):
    # O mês vira texto ("jun/26"), assim cada barra fica em cima do mês certo
    meses = [f"{MESES[m.month - 1]}/{m.year % 100}" for m in tabela.index]

    figura = go.Figure(
        go.Bar(
            x=meses,
            y=tabela[TODOS].tolist(),
            marker_color=VERMELHO,
            hovertemplate="%{x}: R$ %{y:,.2f}<extra></extra>",
        )
    )

    # Um botão por opção do menu. Cada um troca os valores do gráfico.
    # Quando entrar outro gráfico nesta figura, basta pôr os valores dele na lista "y".
    botoes = []
    for produto in tabela.columns:
        botoes.append(
            dict(
                label=produto,
                method="update",
                args=[
                    {"y": [tabela[produto].tolist()]},
                    {"yaxis.autorange": True},
                ],
            )
        )

    figura.update_layout(
        title=dict(text="Faturamento por mês", x=0, xref="paper", y=1, yref="paper", yanchor="bottom", pad_b=65),
        xaxis_title="Mês",
        yaxis=dict(title="Faturamento (R$)", rangemode="tozero", tickformat=",.0f"),
        separators=",.",  # 1.234,56
        font_family="Inter, Arial, sans-serif",
        plot_bgcolor="#FAF7F7",
        margin=dict(t=120, l=70, r=20, b=60),
        updatemenus=[
            dict(buttons=botoes, active=0, x=0, xanchor="left", y=1, yanchor="bottom", pad_b=15)
        ],
    )
    return figura


def main():
    tabela = faturamento_por_mes(carregar_vendas())
    figura = criar_figura(tabela)
    figura.write_html(
        SAIDA,
        include_plotlyjs="cdn",
        config={"responsive": True, "displayModeBar": False},
    )
    print("Página gerada:", SAIDA.name)


if __name__ == "__main__":
    main()
