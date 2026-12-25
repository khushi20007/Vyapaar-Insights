# Vyapaar Insights

An interactive dashboard for exploring sales and profitability across 500 Indian e-commerce orders from 2018. Filter by quarter, region, state, product category or payment method to see how revenue and profit change.

[**Open dashboard**](https://khushi20007.github.io/Vyapaar-Insights/) · [SQL analysis](sql/03_business_analysis.sql) · [Excel workbook](excel/) · [Power BI report](powerbi/)

## Sales summary

| Revenue | Profit | Profit margin | Units sold | Average order value |
|---:|---:|---:|---:|---:|
| ₹4,37,771 | ₹36,963 | 8.44% | 5,615 | ₹875.54 |

## Key findings

- **States** — Maharashtra led in revenue. Madhya Pradesh earned ₹419 more profit despite recording ₹15,035 less in sales.
- **Products** — Electronics generated the most revenue, while Clothing earned the most profit.
- **Losses** — Furnishings recorded a net loss of ₹806 on ₹13,484 in sales.

## Tech stack

| Technology | Role in the project |
|---|---|
| Python, Pandas | Join orders and sales lines by order ID, validate totals and derive time and region fields |
| MySQL | Analyse category margins, rank states and calculate monthly growth with CTEs and window functions |
| Excel | Cross-check KPIs and explore sales using PivotTables, charts and slicers |
| Power BI, DAX | Calculate measures for the overview, product, payment and regional pages |
| HTML, CSS, JavaScript | Build the responsive layout, navigation and filters |
| Papa Parse, Chart.js | Read the CSV in the browser and redraw charts as filters change |

## How it works

[Python and Pandas](scripts/data_cleaning.py) clean and combine order details into [1,500 sales records](data/processed/sales.csv). The project uses 25 MySQL queries to analyse sales trends, Excel to cross-check totals and Power BI to explore performance across four report pages.

The [web dashboard](dashboard/) uses HTML, CSS, JavaScript, Papa Parse and Chart.js. It reads the processed CSV directly.

## Project architecture

```mermaid
flowchart TD
    A[Orders.csv] --> C[Clean and join by Order ID]
    B[Details.csv] --> C
    C --> D[Processed sales.csv]
    D -->|Import| E[MySQL analysis]
    D -->|Import| F[Excel dashboard]
    D -->|Read in browser| G[Web dashboard]
    D -->|Embed a snapshot| H[Power BI report]
```

The web dashboard reads the CSV each time the page loads. Power BI uses an embedded copy, so changes to the CSV require a separate report update.

## Run locally

From the repository root, start a local server with Python 3.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000/dashboard/](http://127.0.0.1:8000/dashboard/). The browser needs internet access to load Chart.js and Papa Parse.

## Data source

[Online Sales Data by Samruddhi Bhosale](https://www.kaggle.com/datasets/samruddhi4040/online-sales-data). The source does not specify a currency, so this analysis assumes Indian rupees.

[Khushi Mehta](https://github.com/khushi20007)
