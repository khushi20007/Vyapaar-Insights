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