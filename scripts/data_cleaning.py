import pandas as pd

#Load the dataset
orders = pd.read_csv("data/raw/orders.csv")
details = pd.read_csv("data/raw/Details.csv")

#Display First five records
print("Orders Dataset")
print(orders.head())

print("\nDetails Dataset")
print(details.head())

#check dataset dimensions
print("\nOrders Shape:", orders.shape)
print("Details Shape:",details.shape)

# Display column names
print("\nOrder Columns:", orders.columns.tolist())
print("Details COlumns:", details.columns.tolist())

# check for the missing values
print("\nMissing values in Orders:")
print(orders.isnull().sum())

print("\nMissing values in Details:")
print(details.isnull().sum())

# Check for duplicate rows
print("\n Duplicate Orders:", orders.duplicated().sum())
print("Duplicate Details:", details.duplicated().sum())

#check the uniqueness of Order Id
print("Duplicate Order IDs:", orders['Order ID'].duplicated().sum())

# CHeck data types
print("\nOrders Data Types:")
print(orders.dtypes)
print("\nDetails Data Types:")  
print(details.dtypes)   

#Explore Cateogorial Values
print("\nProduct Categories:")
print(details["Category"].unique())

print("\nPayment Methods:")
print(details["PaymentMode"].unique())

print("\nStates:")
print(orders["State"].unique())

# Remove unnecessary customer information
orders = orders.drop(columns=["CustomerName"])

#Remove leading and trailing spaces
for column in orders.select_dtypes(include=["object","string"]):
    orders[column] = orders[column].str.strip()

for column in details.select_dtypes(include=["object","string"]):
    details[column] = details[column].str.strip()

#convert Order Date to datetime
orders["Order Date"] = pd.to_datetime(
    orders["Order Date"],
    format="%d-%m-%Y"
)

#Correct spelling errors
details["Sub-Category"] = details["Sub-Category"].replace(
    "Hankerchief","Handkerchief"
)

# check invlaid numerical values
print("\n Invalid Sales Amounts:",
      (details["Amount"] <= 0).sum())

print("Invalid Qunantities:",
      (details["Quantity"] <= 0).sum() )

print("Loss Making Records:",
      (details["Profit"]<0).sum())

#verify cleaned dataset
print("\n Cleaned Orders Dataset:")
print(orders.head())

print("\nCleaned Details Dataset:")
print(details.head())

print("\nUpdated Orders Data Types:")
print(orders.dtypes)

print("\nUpdated Orders Shape:", orders.shape)
print("Updated Details Shape:", details.shape)

#check whether both datasets contain matching order IDs
print("\nMatching Order IDs:",
      set(orders["Order ID"]) == set(details["Order ID"]))

# merge both datasets using INNER JOINS
sales = pd.merge(
    details,
    orders,
    on="Order ID",
    how="inner",
    validate="many_to_one"
)

#display merged dataset
print("\nMerged Dataset:")
print(sales.head())

print("\nMerged Dataset Shape:", sales.shape)

print("\nTotal Unique Orders:",
      sales["Order ID"].nunique())

print("\nTotal Sales:", sales["Amount"].sum())

print("\nTotal Profit:", sales["Profit"].sum())

print("Total Units Sold:", sales["Quantity"].sum())

#Ensure no records or financial values were lost
assert len(sales) == len(details)
assert sales["Amount"].sum() == details["Amount"].sum()
assert sales["Profit"].sum() == details["Profit"].sum()

print("\nData merged and validated successfully!")

# Create unique identification for each sales record
sales.insert(0, "LineID", range(1, len(sales) + 1))

# Extract quarter from order date
sales["Quarter"] = "Q" + sales["Order Date"].dt.quarter.astype(str)

# Extract year and month
sales["Period"] = sales["Order Date"].dt.strftime("%Y-%m")

# Extract day of the week
sales["Weekday"] = sales["Order Date"].dt.day_name()

# Define geographical regions
regions = {
    "North": [
        "Delhi", "Punjab", "Haryana",
        "Himachal Pradesh", "Jammu and Kashmir",
        "Uttar Pradesh", "Rajasthan"
    ],

    "South": [
        "Andhra Pradesh", "Kerala",
        "Karnataka", "Tamil Nadu"
    ],

    "West": [
        "Maharashtra", "Gujarat", "Goa"
    ],

    "East": [
        "West Bengal", "Bihar"
    ],

    "Central": [
        "Madhya Pradesh"
    ],

    "Northeast": [
        "Nagaland", "Sikkim"
    ]
}

# Create state-to-region mapping
state_region = {}

for region, states in regions.items():
    for state in states:
        state_region[state] = region

# Create Region column
sales["Region"] = sales["State"].map(state_region)

# Verify engineered features
print("\nNew Features:")

print(sales[[
    "LineID",
    "Order Date",
    "Quarter",
    "Period",
    "Weekday",
    "State",
    "Region"
]].head())

print("\nUpdated Dataset Shape:", sales.shape)

print("\nMissing Regions:", sales["Region"].isnull().sum())

print("\nUnique Regions:", sales["Region"].unique())

# Rename columns for consistency
sales = sales.rename(columns={
    "Order ID": "OrderID",
    "Order Date": "OrderDate",
    "Sub-Category": "Subcategory",
    "Amount": "Sales",
    "Quantity": "Units"
})

# Organize columns in a logical order
sales = sales[[
    "LineID",
    "OrderID",
    "OrderDate",
    "City",
    "PaymentMode",
    "Region",
    "State",
    "Category",
    "Subcategory",
    "Quarter",
    "Sales",
    "Profit",
    "Units",
    "Period",
    "Weekday"
]]

# Final validation checks
assert sales.isnull().sum().sum() == 0
assert sales["LineID"].is_unique
assert sales["OrderID"].nunique() == 500
assert sales.shape == (1500, 15)

print("\nAll data validation checks passed!")

# Export cleaned dataset
sales.to_csv("data/processed/sales.csv", index=False)

print("\nCleaned dataset exported successfully!")

# Final dataset summary
print("\n----- VYAPAAR INSIGHTS -----")

print("Total Records:", len(sales))
print("Total Orders:", sales["OrderID"].nunique())
print("Total Sales:", sales["Sales"].sum())
print("Total Profit:", sales["Profit"].sum())
print("Total Units Sold:", sales["Units"].sum())
print("Total States:", sales["State"].nunique())
print("Total Cities:", sales["City"].nunique())
print("Total Categories:", sales["Category"].nunique())