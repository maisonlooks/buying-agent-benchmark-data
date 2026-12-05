# Buying Agent Policy Benchmark Dataset (CC BY 4.0)

An open, machine-readable dataset of audited public policies across 18 active Chinese cross-border buying agents (Weidian, Taobao, Tmall, and 1688 purchasing services), covering published service fees, complimentary warehouse storage windows, free QC photo allowances, customs declaration notes, and supported payment methods.

Live updated facts, daily FX markup calibrations, and searchable item catalogs are maintained on the [MaisonLooks Agent Spreadsheets Hub](https://maisonlooks.com/en/spreadsheet).

## Dataset Contents

- `data/agents-policy-snapshot-2026.csv` — 18 audited active buying agents with verification timestamps and per-agent reference URLs.
- `schema/agents-policy.schema.json` — JSON Schema documenting field names, types, and `null` semantics (missing/unpublished policies are explicitly recorded as `null` or `unpublished`, never coerced to `0`).
- `scripts/summarize.mjs` — zero-dependency Node.js script that reproduces aggregate statistics from the CSV.

## Reproduce Summary Statistics

```bash
node scripts/summarize.mjs
```

## Covered Buying Agents & Live Reference Pages

| Agent | Tier | Free Storage | Free QC Photos | Live Reference |
|---|---:|---:|---|---|
| KakoBuy | T1 | 180 days | 3 | [KakoBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/kakobuy) |
| CNFans | T1 | 60 days | 3–5 | [CNFans Spreadsheet](https://maisonlooks.com/en/spreadsheet/cnfans) |
| ACBuy | T1 | 90 days | 3–5 | [ACBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/acbuy) |
| Superbuy | T1 | 90 days | 3 | [Superbuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/superbuy) |
| OopBuy | T1 | 90 days | unpublished | [OopBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/oopbuy) |
| LitBuy | T1 | 90 days | unpublished | [LitBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/litbuy) |
| CSSBuy | T1 | 90 days | unpublished | [CSSBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/cssbuy) |
| Sugargoo | T1 | 100 days | 7 (5 product + 2 parcel) | [Sugargoo Spreadsheet](https://maisonlooks.com/en/spreadsheet/sugargoo) |
| AllChinaBuy | T2 | 90 days | 3 | [AllChinaBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/allchinabuy) |
| HooBuy | T2 | 90 days | unpublished | [HooBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/hoobuy) |
| USFans | T2 | 90 days | 3–5 | [USFans Spreadsheet](https://maisonlooks.com/en/spreadsheet/usfans) |
| JoyaGoo | T2 | 90 days | Arrival photos included | [JoyaGoo Spreadsheet](https://maisonlooks.com/en/spreadsheet/joyagoo) |
| Hipobuy | T2 | 90 days | unpublished | [Hipobuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/hipobuy) |
| LoveGoBuy | T2 | 60 days | 3–5 | [LoveGoBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/lovegobuy) |
| PikoBuy | T2 | unpublished | Included (count unpublished) | [PikoBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/pikobuy) |
| LoloBuy | T2 | 180 days | Usually 3–6 | [LoloBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/lolobuy) |
| FansBuy | T2 | 90 days | unpublished | [FansBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/fansbuy) |
| SinaBuy | T2 | 300 days | Appearance inspection | [SinaBuy Spreadsheet](https://maisonlooks.com/en/spreadsheet/sinabuy) |

## Citation & License

Licensed under **CC BY 4.0** (see [LICENSE](./LICENSE)). When referencing or republishing this dataset in articles, research notes, or benchmarks, please attribute **MaisonLooks** with a link to `https://maisonlooks.com/en/spreadsheet`.
