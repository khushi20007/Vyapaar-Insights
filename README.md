
# Vyapaar Insights

An end-to-end data analytics and business intelligence project exploring sales and profitability across 500 Indian e-commerce orders from 2018.

The platform integrates Python, MySQL, Excel and Power BI to analyse transactional data, evaluate business performance and identify sales trends. It features an embedded interactive Power BI report, a complementary web analytics dashboard and dedicated access to analytical resources.

[**Live Dashboard**](https://khushi20007.github.io/Vyapaar-Insights/) · [Web Analytics](https://khushi20007.github.io/Vyapaar-Insights/dashboard/) · [SQL Analysis](sql/03_business_analysis.sql) · [Excel Workbook](excel/) · [Power BI Report](powerbi/)

## Sales Summary

| Revenue | Profit | Profit Margin | Orders | Units Sold | Average Order Value |
|---:|---:|---:|---:|---:|---:|
| ₹4,37,771 | ₹36,963 | 8.44% | 500 | 5,615 | ₹875.54 |

## Key Findings

- **States** — Maharashtra led in revenue. Madhya Pradesh earned ₹419 more profit despite recording ₹15,035 less in sales.
- **Products** — Electronics generated the most revenue, while Clothing earned the most profit.
- **Losses** — Furnishings recorded a net loss of ₹806 on ₹13,484 in sales.

## Platform Features

### Power BI Dashboard

The primary business intelligence dashboard is published through Power BI Service and embedded directly into the website.

The report consists of four interactive pages:

| Report Page | Analytical Focus |
|---|---|
| Overview | Revenue, profit, orders and monthly sales trends |
| Products | Category and subcategory performance |
| Payments | Payment preferences and transaction distribution |
| Regions | State-wise and regional sales performance |

The report includes DAX measures, interactive KPI cards, slicers and cross-filtering visualisations.

### Web Analytics

A complementary browser-based dashboard built using JavaScript and Chart.js.

Users can filter sales data by quarter, region, state, product category and payment method to explore changes in revenue, profitability and order performance.

### Analysis Resources

A dedicated section provides access to the analytical components behind the project:

- Excel workbooks containing PivotTables, charts and KPI validation.
- 25 MySQL queries covering business performance and sales trends.
- Python scripts for data cleaning and preprocessing.
- Original Power BI report files.

## Tech Stack

| Technology | Role in the Project |
|---|---|
| Python, Pandas | Join orders and sales lines by order ID, validate totals and derive time and region fields |
| MySQL | Analyse category margins, rank states and calculate monthly growth using CTEs and window functions |
| Microsoft Excel | Cross-check KPIs and explore sales using PivotTables, charts and slicers |
| Power BI, DAX | Data modelling, business metric calculations and interactive reporting |
| Power BI Service | Publish and host the interactive business intelligence report |
| HTML, CSS, JavaScript | Build the responsive web platform, navigation and dashboard functionality |
| Papa Parse, Chart.js | Process CSV data in the browser and update visualisations dynamically |
| iframe | Embed the published Power BI report into the website |
| GitHub Pages | Host and deploy the web platform |

## How It Works

[Python and Pandas](scripts/data_cleaning.py) clean and combine order details into [1,500 sales records](data/processed/sales.csv).

The processed dataset is used across four analytical components:

- **MySQL** — Executes 25 business analysis queries to identify sales trends, profitability patterns and regional performance.
- **Excel** — Cross-checks business metrics and explores transactional data using PivotTables and charts.
- **Power BI** — Uses an imported data model and DAX measures to generate four interactive report pages.
- **Web Analytics** — Reads the processed CSV directly using Papa Parse and generates dynamic visualisations with Chart.js.

The Power BI report is published through Power BI Service and embedded into the main website. The web analytics dashboard and analytical resources are accessible through the same platform.

## Project Architecture

```mermaid
flowchart TD
    A[Orders.csv] --> C[Python and Pandas - Clean and Join by Order ID]
    B[Details.csv] --> C

    C --> D[Processed sales.csv]

    D -->|Import| E[MySQL Database]
    D -->|Import| F[Excel Analysis]
    D -->|Import| G[Power BI Data Model]
    D -->|Read in Browser| H[Papa Parse]

    E --> I[25 SQL Business Queries]
    F --> J[PivotTables and KPI Validation]

    G --> K[DAX Measures]
    K --> L[Four-Page Power BI Report]
    L --> M[Power BI Service]
    M --> N[Public Report Embedding]

    H --> O[Chart.js Web Analytics]

    I --> P[Analysis Resources]
    J --> P
    C --> P

    N --> Q[Vyapaar Insights Web Platform]
    O --> Q
    P --> Q

    Q --> R[GitHub Pages Deployment]
```


## Data Refresh

All analytical components use a common processed dataset.

The web analytics dashboard reads the CSV each time the page loads. Power BI uses an imported data model published through Power BI Service.

Changes to the source dataset require refreshing and republishing the Power BI report. The current implementation does not use a real-time database connection.

## Run Locally

Clone the repository:

```bash
git clone https://github.com/khushi20007/Vyapaar-Insights.git
cd Vyapaar-Insights
```

From the repository root, start a local server using Python 3:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open the following URLs:

- [Main Platform — Power BI Dashboard](http://127.0.0.1:8000/)
- [Web Analytics Dashboard](http://127.0.0.1:8000/dashboard/)

Internet access is required to load the embedded Power BI report, Chart.js and Papa Parse.

## Data Source

[Online Sales Data by Samruddhi Bhosale](https://www.kaggle.com/datasets/samruddhi4040/online-sales-data).

The source dataset does not specify a currency; therefore, this analysis assumes Indian rupees (INR).

## Author

[Khushi Mehta](https://github.com/khushi20007)
