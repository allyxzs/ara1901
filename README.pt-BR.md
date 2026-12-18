<p align="center"><img src="assets/demo.gif" alt="ARA 1901 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1901 logo" width="120"></p>

# ARA 1901 — Calendário de Safras

**O que está na safra, no pico, chegando e acabando — por mês e região.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1901/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1901 guarda um calendário embutido de 24 frutas, legumes e ervas com meses de safra e de pico (base do hemisfério sul). Escolha um mês e uma de cinco regiões; deslocamentos regionais movem produtos tropicais e temperados, e o agente lista o que está na safra, no pico, o que chega no mês seguinte e o que está acabando, além da contagem de abundância dos 12 meses.

- Roda das estações com 12 segmentos de meses e caixas de produtos
- Calendário embutido de 24 itens com meses de pico e nomes trilíngues
- Cinco regiões com deslocamentos para tropicais e temperados
- Listas do que chega e do que acaba, gráfico de abundância de 12 meses
- Trilíngue EN (padrão) / PT / ES, CLI + API JSON local, zero dependências

## Interface

![ARA 1901](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1901 demo
./bin/ara1901 calendar exemplo/estacao.json
./bin/ara1901 grafico assets/grafico.svg
./bin/ara1901 serve   # http://127.0.0.1:19010
make check
```

## Demo determinística

```text
ARA 1901 — Seasonal Produce Calendar (demo, 2026-12-18)
Dec · southeast · 15 in season · 8 at peak
* basil           herb       months Jan Feb Mar Apr Oct Nov Dec
* corn            vegetable  months Jan Feb Mar Nov Dec
* mango           fruit      months Jan Feb Nov Dec
* mint            herb       months Jan Feb Mar Sep Oct Nov Dec
* okra            vegetable  months Jan Feb Mar Nov Dec
* pineapple       fruit      months Jan Feb Mar Oct Nov Dec
* watermelon      fruit      months Jan Feb Oct Nov Dec
* zucchini        vegetable  months Jan Feb Mar Sep Oct Nov Dec
  banana          fruit      months Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
  carrot          vegetable  months Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
  coriander       herb       months Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
  grape           fruit      months Jan Feb Mar Dec
  papaya          fruit      months Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
  passion fruit   fruit      months Jan Feb Mar Apr May Jun Dec
  tomato          vegetable  months Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
coming next month: —
ending this month: —
by month: Jan 15 · Feb 16 · Mar 16 · Apr 12 · May 14 · Jun 15 · Jul 13 · Aug 12 · Sep 13 · Oct 13 · Nov 13 · Dec 15
```

## Exemplo de entrada

[`exemplo/estacao.json`](exemplo/estacao.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1901","porta":19010}` — verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/calendar` | análise principal (corpo JSON) |

## Testes

```bash
make check
```

## Privacidade

Local-first: o servidor escuta só em `127.0.0.1:19010`, sem rede externa, sem CDN, sem telemetria. Seus dados nunca saem da sua máquina.

## Limites honestos

Limites honestos: um guia aproximado de sazonalidade embutido, com deslocamentos regionais simplificados — colheitas reais mudam com clima, cultivar, irrigação e importações, e produtos de estufa ignoram estações. Não é um calendário agrícola oficial e nada diz sobre preço, qualidade ou segurança alimentar; confira produtores locais e inspecione os produtos.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
