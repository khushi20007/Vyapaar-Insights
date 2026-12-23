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
