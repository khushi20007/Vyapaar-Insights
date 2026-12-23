USE vyapaar_insights;

-- 1. Overall Business Performance
SELECT 
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit,
    COUNT(DISTINCT OrderID) AS Total_Orders,
    SUM(Units) AS Total_Units
FROM sales;

-- 2. Overall Profit Margin
SELECT
    ROUND(SUM(Profit) / SUM(Sales) * 100, 2)
    AS Profit_Margin
FROM sales;

-- 3. Average Order Value
SELECT
    ROUND(SUM(Sales) / COUNT(DISTINCT OrderID), 2)
    AS Average_Order_Value
FROM sales;

-- 4. Average Profit Per Order
SELECT
    ROUND(SUM(Profit) / COUNT(DISTINCT OrderID), 2)
    AS Profit_Per_Order
FROM sales;

-- 5. Average Units Per Order
SELECT
    ROUND(SUM(Units) / COUNT(DISTINCT OrderID), 2)
    AS Average_Units_Per_Order
FROM sales;