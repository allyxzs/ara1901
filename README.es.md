<p align="center"><img src="assets/demo.gif" alt="ARA 1901 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1901 logo" width="120"></p>

# ARA 1901 — Calendario de Temporada

**Qué está en temporada, en su punto máximo, llegando y terminando — por mes y región.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1901/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1901 guarda un calendario integrado de 24 frutas, verduras y hierbas con sus meses de temporada y de máximo (base del hemisferio sur). Elige un mes y una de cinco regiones; los desplazamientos regionales mueven productos tropicales y templados, y el agente lista lo que está en temporada, en su máximo, lo que llega el mes siguiente y lo que está terminando, además del conteo de abundancia de los 12 meses.

- Rueda de las estaciones con 12 segmentos de meses y cajas de productos
- Calendario integrado de 24 artículos con meses máximos y nombres trilingües
- Cinco regiones con desplazamientos para tropicales y templados
- Listas de lo que llega y lo que termina, gráfico de abundancia de 12 meses
- Trilingüe EN (predeterminado) / PT / ES, CLI + API JSON local, cero dependencias

## Interfaz

![ARA 1901](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1901 demo
./bin/ara1901 calendar exemplo/estacao.json
./bin/ara1901 grafico assets/grafico.svg
./bin/ara1901 serve   # http://127.0.0.1:19010
make check
```

## Demo determinista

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

## Ejemplo de entrada

[`exemplo/estacao.json`](exemplo/estacao.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1901","porta":19010}` — comprobación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/calendar` | análisis principal (cuerpo JSON) |

## Pruebas

```bash
make check
```

## Privacidad

Local-first: el servidor escucha solo en `127.0.0.1:19010`, sin red externa, sin CDN, sin telemetría. Tus datos nunca salen de tu máquina.

## Límites honestos

Límites honestos: una guía aproximada de estacionalidad integrada, con desplazamientos regionales simplificados: las cosechas reales cambian con el clima, el cultivar, el riego y las importaciones, y los productos de invernadero ignoran las estaciones. No es un calendario agrícola oficial y no dice nada sobre precio, calidad o seguridad alimentaria; consulta productores locales e inspecciona los productos.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
