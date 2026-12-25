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
        updateKPIs(filteredData);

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