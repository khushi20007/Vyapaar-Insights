// Store the original and filtered datasets
let salesData = [];
let filteredData = [];

// Load CSV dataset
async function loadData() {

    try {

        const response = await fetch("../data/processed/sales.csv");

        if (!response.ok) {
            throw new Error("Unable to load CSV file");
        }

        const csvText = await response.text();

        const results = Papa.parse(csvText, {
            header: true,
            skipEmptyLines: "greedy",
            dynamicTyping: {
                LineID: true,
                Sales: true,
                Profit: true,
                Units: true
            }
        });

        // Check for parsing errors
        if (results.errors.length > 0) {
            console.error(results.errors);
            throw new Error("Error while parsing CSV data");
        }

        // Store parsed data
        salesData = results.data;

        // Create a separate copy for filtering
        filteredData = [...salesData];

        // Verify dataset
        console.log("Dataset loaded successfully!");

        console.log("Total Records:", salesData.length);

        console.log("Column Names:", results.meta.fields);

        console.table(salesData.slice(0, 5));

        // Validate unique orders
        const uniqueOrders = new Set(
            salesData.map(row => row.OrderID)
        );

        console.log("Total Orders:", uniqueOrders.size);

        // Update dashboard KPI cards
        initializeFilters();
        initializeNavigation();
        updateDashboard();

    } catch (error) {

        console.error("Error:", error);

        const message = document.createElement("div");

        message.className = "error-message";

        message.textContent =
            "Unable to load sales data. Please check the CSV file.";

        document.querySelector(".container").prepend(message);
    }
}

// Execute when the page loads
loadData();

// ==============================
// Indian Currency Formatting
// ==============================

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
    }).format(value);
}


// ==============================
// Number Formatting
// ==============================

function formatNumber(value) {
    return new Intl.NumberFormat("en-IN").format(value);
}


// ==============================
// Dynamic KPI Calculations
// ==============================

function updateKPIs(data) {

    // Calculate total revenue
    const totalRevenue = data.reduce(
        (sum, row) => sum + row.Sales, 0
    );

    // Calculate total profit
    const totalProfit = data.reduce(
        (sum, row) => sum + row.Profit, 0
    );

    // Calculate profit margin
    const profitMargin = totalRevenue !== 0
        ? (totalProfit / totalRevenue) * 100
        : 0;

    // Calculate unique orders
    const totalOrders = new Set(
        data.map(row => row.OrderID)
    ).size;

    // Calculate total units sold
    const totalUnits = data.reduce(
        (sum, row) => sum + row.Units, 0
    );

    // Update Revenue Card
    document.getElementById("revenue").textContent =
        formatCurrency(totalRevenue);

    // Update Profit Card
    document.getElementById("profit").textContent =
        formatCurrency(totalProfit);

    // Update Profit Margin Card
    document.getElementById("margin").textContent =
        profitMargin.toFixed(2) + "%";

    // Update Orders Card
    document.getElementById("orders").textContent =
        formatNumber(totalOrders);

    // Update Units Card
    document.getElementById("units").textContent =
        formatNumber(totalUnits);

}
// ==============================
// CHART INSTANCES
// ==============================

let monthlyChart;
let categoryChart;
let stateChart;
let paymentChart;


// ==============================
// CHART COLORS
// ==============================

const chartColors = [
    "#0d9488",
    "#3b82f6",
    "#8b5cf6",
    "#f59e0b",
    "#ef4444",
    "#06b6d4"
];


// ==============================
// GROUP AND SUM DATA
// ==============================

function groupData(data, groupKey, valueKey) {

    const result = Object.create(null);

    data.forEach(row => {

        const key = row[groupKey];

        if (!result[key]) {
            result[key] = 0;
        }

        result[key] += row[valueKey];

    });

    return result;
}


// ==============================
// UPDATE ALL CHARTS
// ==============================

function updateCharts(data) {

    createMonthlyChart(data);
    createCategoryChart(data);
    createStateChart(data);
    createPaymentChart(data);

}


// ==============================
// 1. MONTHLY REVENUE AND PROFIT
// ==============================

function createMonthlyChart(data) {

    const monthlySales = groupData(
        data, "Period", "Sales"
    );

    const monthlyProfit = groupData(
        data, "Period", "Profit"
    );

    const months = Object.keys(monthlySales).sort();

    const monthLabels = months.map(month => {

        const [year, monthNumber] = month.split("-");

        return new Date(
            Number(year),
            Number(monthNumber) - 1
        ).toLocaleString("en-IN", {
            month: "short"
        });

    });

    if (monthlyChart) {
        monthlyChart.destroy();
    }

    monthlyChart = new Chart(
        document.getElementById("monthlyChart"),
        {
            type: "line",

            data: {
                labels: monthLabels,

                datasets: [
                    {
                        label: "Revenue",

                        data: months.map(
                            month => monthlySales[month]
                        ),

                        borderColor: "#0d9488",
                        backgroundColor: "rgba(13,148,136,0.10)",
                        borderWidth: 3,
                        tension: 0.3,
                        fill: true,
                        pointRadius: 4
                    },

                    {
                        label: "Profit",

                        data: months.map(
                            month => monthlyProfit[month]
                        ),

                        borderColor: "#3b82f6",
                        backgroundColor: "rgba(59,130,246,0.08)",
                        borderWidth: 3,
                        tension: 0.3,
                        fill: true,
                        pointRadius: 4
                    }
                ]
            },

            options: {
                responsive: true,

                plugins: {
                    legend: {
                        position: "bottom"
                    },

                    tooltip: {
                        callbacks: {
                            label: context =>
                                context.dataset.label + ": " +
                                formatCurrency(context.parsed.y)
                        }
                    }
                },

                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },

                    y: {
                        beginAtZero: true,

                        ticks: {
                            callback: value =>
                                formatCurrency(value)
                        }
                    }
                }
            }
        }
    );
}


// ==============================
// 2. CATEGORY DISTRIBUTION
// ==============================

function createCategoryChart(data) {

    const categorySales = groupData(
        data, "Category", "Sales"
    );

    const total = Object.values(categorySales)
        .reduce((sum, value) => sum + value, 0);

    if (categoryChart) {
        categoryChart.destroy();
    }

    categoryChart = new Chart(
        document.getElementById("categoryChart"),
        {
            type: "doughnut",

            data: {
                labels: Object.keys(categorySales),

                datasets: [
                    {
                        data: Object.values(categorySales),
                        backgroundColor: chartColors,
                        borderColor: "#ffffff",
                        borderWidth: 4,
                        hoverOffset: 8
                    }
                ]
            },

            options: {
                responsive: true,
                aspectRatio: 2,
                cutout: "65%",

                plugins: {
                    legend: {
                        position: "bottom"
                    },

                    tooltip: {
                        callbacks: {
                            label: context => {

                                const value = context.raw;

                                const percentage = total
                                    ? ((value / total) * 100)
                                        .toFixed(2)
                                    : "0.00";

                                return context.label + ": " +
                                    formatCurrency(value) +
                                    " (" + percentage + "%)";
                            }
                        }
                    }
                }
            }
        }
    );
}


// ==============================
// 3. TOP PERFORMING STATES
// ==============================

function createStateChart(data) {

    const stateSales = groupData(
        data, "State", "Sales"
    );

    const topStates = Object.entries(stateSales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    if (stateChart) {
        stateChart.destroy();
    }

    stateChart = new Chart(
        document.getElementById("stateChart"),
        {
            type: "bar",

            data: {
                labels: topStates.map(item => item[0]),

                datasets: [
                    {
                        label: "Revenue",

                        data: topStates.map(
                            item => item[1]
                        ),

                        backgroundColor: "#0d9488",
                        hoverBackgroundColor: "#115e59",
                        borderRadius: 6,
                        maxBarThickness: 35
                    }
                ]
            },

            options: {
                responsive: true,
                indexAxis: "y",

                plugins: {
                    legend: {
                        display: false
                    },

                    tooltip: {
                        callbacks: {
                            label: context =>
                                formatCurrency(context.parsed.x)
                        }
                    }
                },

                scales: {
                    x: {
                        beginAtZero: true,

                        ticks: {
                            callback: value =>
                                formatCurrency(value)
                        }
                    },

                    y: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        }
    );
}


// ==============================
// 4. PAYMENT METHOD DISTRIBUTION
// ==============================

function createPaymentChart(data) {

    const paymentSales = groupData(
        data, "PaymentMode", "Sales"
    );

    const sortedPayments = Object.entries(paymentSales)
        .sort((a, b) => b[1] - a[1]);

    if (paymentChart) {
        paymentChart.destroy();
    }

    paymentChart = new Chart(
        document.getElementById("paymentChart"),
        {
            type: "bar",

            data: {
                labels: sortedPayments.map(
                    item => item[0]
                ),

                datasets: [
                    {
                        label: "Revenue",

                        data: sortedPayments.map(
                            item => item[1]
                        ),

                        backgroundColor: chartColors,
                        borderRadius: 8,
                        maxBarThickness: 55
                    }
                ]
            },

            options: {
                responsive: true,

                plugins: {
                    legend: {
                        display: false
                    },

                    tooltip: {
                        callbacks: {
                            label: context =>
                                formatCurrency(context.parsed.y)
                        }
                    }
                },

                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },

                    y: {
                        beginAtZero: true,

                        ticks: {
                            callback: value =>
                                formatCurrency(value)
                        }
                    }
                }
            }
        }
    );
}

// ==============================
// FILTER CONFIGURATION
// ==============================

const filterConfig = {
    "quarter-filter": "Quarter",
    "region-filter": "Region",
    "category-filter": "Category",
    "payment-filter": "PaymentMode",
    "state-filter": "State"
};

let currentPage = "overview";


// ==============================
// INITIALIZE FILTERS
// ==============================

function initializeFilters() {

    Object.entries(filterConfig).forEach(([id, column]) => {

        const dropdown = document.getElementById(id);

        const uniqueValues = [
            ...new Set(
                salesData.map(row => row[column])
            )
        ].filter(Boolean).sort();

        uniqueValues.forEach(value => {

            const option = document.createElement("option");

            option.value = value;
            option.textContent = value;

            dropdown.appendChild(option);

        });

        dropdown.addEventListener("change", applyFilters);

    });

    document.getElementById("reset-btn")
        .addEventListener("click", resetFilters);

}


// ==============================
// APPLY FILTERS
// ==============================

function applyFilters() {

    filteredData = salesData.filter(row => {

        return Object.entries(filterConfig).every(
            ([id, column]) => {

                const selectedValue =
                    document.getElementById(id).value;

                return selectedValue === "" ||
                    row[column] === selectedValue;

            }
        );

    });

    updateDashboard();

}


// ==============================
// RESET FILTERS
// ==============================

function resetFilters() {

    Object.keys(filterConfig).forEach(id => {

        document.getElementById(id).value = "";

    });

    filteredData = [...salesData];

    updateDashboard();

}


// ==============================
// NAVIGATION
// ==============================

function initializeNavigation() {

    const buttons = document.querySelectorAll(".nav-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            currentPage = button.dataset.page;

            document.querySelectorAll(".dashboard-page")
                .forEach(page => {

                    page.hidden = page.id !== currentPage;

                });

            updateDashboard();

        });

    });

}


// ==============================
// PAGE HEADINGS
// ==============================

const pageDetails = {

    overview: {
        title: "Sales & Profitability",
        description:
            "Explore business performance across India"
    },

    products: {
        title: "Product Analysis",
        description:
            "Compare product demand, revenue and profitability"
    },

    payments: {
        title: "Payment Analysis",
        description:
            "Understand payment preferences and revenue contribution"
    },

    regions: {
        title: "Regional Analysis",
        description:
            "Explore sales and profitability across Indian states"
    }

};


// ==============================
// GENERATE SUMMARY DATA
// ==============================

function generateSummary(data, groupKey) {

    const summary = new Map();

    data.forEach(row => {

        const key = row[groupKey];

        if (!summary.has(key)) {

            summary.set(key, {
                name: key,
                revenue: 0,
                profit: 0,
                units: 0,
                orders: new Set()
            });

        }

        const item = summary.get(key);

        item.revenue += row.Sales;
        item.profit += row.Profit;
        item.units += row.Units;
        item.orders.add(row.OrderID);

    });

    return Array.from(summary.values())
        .sort((a, b) => b.revenue - a.revenue);

}


// ==============================
// CREATE ANALYTICAL TABLE
// ==============================

function createAnalysisTable(data, groupKey, heading) {

    const summary = generateSummary(data, groupKey);

    const container = document.createElement("div");

    container.className = "table-container";

    const title = document.createElement("h3");

    title.textContent = heading;

    container.appendChild(title);

    const table = document.createElement("table");

    const thead = document.createElement("thead");

    const headerRow = document.createElement("tr");

    const headers = [
        groupKey,
        "Revenue",
        "Profit",
        "Orders",
        "Units Sold",
        "Profit Margin"
    ];

    headers.forEach(header => {

        const th = document.createElement("th");

        th.textContent = header;

        headerRow.appendChild(th);

    });

    thead.appendChild(headerRow);

    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    summary.forEach(item => {

        const margin = item.revenue !== 0
            ? (item.profit / item.revenue) * 100
            : 0;

        const tr = document.createElement("tr");

        const values = [
            item.name,
            formatCurrency(item.revenue),
            formatCurrency(item.profit),
            formatNumber(item.orders.size),
            formatNumber(item.units),
            margin.toFixed(2) + "%"
        ];

        values.forEach((value, index) => {

            const td = document.createElement("td");

            td.textContent = value;

            if (index === 2 || index === 5) {

                td.className = item.profit < 0
                    ? "negative"
                    : "positive";

            }

            tr.appendChild(td);

        });

        tbody.appendChild(tr);

    });

    table.appendChild(tbody);

    container.appendChild(table);

    return container;

}


// ==============================
// PRODUCT ANALYSIS
// ==============================

function renderProducts(data) {

    const section = document.getElementById("products");

    section.replaceChildren();

    section.appendChild(
        createAnalysisTable(
            data,
            "Category",
            "Category Performance"
        )
    );

    section.appendChild(
        createAnalysisTable(
            data,
            "Subcategory",
            "Subcategory Performance"
        )
    );

}


// ==============================
// PAYMENT ANALYSIS
// ==============================

function renderPayments(data) {

    const section = document.getElementById("payments");

    section.replaceChildren();

    section.appendChild(
        createAnalysisTable(
            data,
            "PaymentMode",
            "Payment Method Performance"
        )
    );

}


// ==============================
// REGIONAL ANALYSIS
// ==============================

function renderRegions(data) {

    const section = document.getElementById("regions");

    section.replaceChildren();

    section.appendChild(
        createAnalysisTable(
            data,
            "Region",
            "Region-wise Performance"
        )
    );

    section.appendChild(
        createAnalysisTable(
            data,
            "State",
            "State-wise Performance"
        )
    );

}


// ==============================
// UPDATE ENTIRE DASHBOARD
// ==============================

function updateDashboard() {

    document.getElementById("page-title").textContent =
        pageDetails[currentPage].title;

    document.getElementById("page-description").textContent =
        pageDetails[currentPage].description;

    updateKPIs(filteredData);

    const existingMessage =
        document.getElementById("no-data-message");

    if (existingMessage) {
        existingMessage.remove();
    }

    const activeSection =
        document.getElementById(currentPage);

    // Handle empty filter results
    if (filteredData.length === 0) {

        activeSection.hidden = true;

        const message = document.createElement("div");

        message.id = "no-data-message";
        message.className = "no-data";

        message.textContent =
            "No matching records found. Try changing the filters.";

        activeSection.before(message);

        return;

    }

    activeSection.hidden = false;

    switch (currentPage) {

        case "overview":
            updateCharts(filteredData);
            break;

        case "products":
            renderProducts(filteredData);
            break;

        case "payments":
            renderPayments(filteredData);
            break;

        case "regions":
            renderRegions(filteredData);
            break;

    }

}