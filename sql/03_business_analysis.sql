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

-- 6. Category-wise Revenue and Profit
SELECT
    Category,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit
FROM sales
GROUP BY Category
ORDER BY Total_Revenue DESC;

-- 7. Top 5 Best-Selling Product Groups
SELECT
    Subcategory,
    SUM(Units) AS Total_Units_Sold
FROM sales
GROUP BY Subcategory
ORDER BY Total_Units_Sold DESC
LIMIT 5;

-- 8. Loss-Making Product Groups
SELECT
    Subcategory,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit
FROM sales
GROUP BY Subcategory
HAVING SUM(Profit) < 0
ORDER BY Total_Profit ASC;

-- 9. Category-wise Profit Margin
SELECT
    Category,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit,
    ROUND(SUM(Profit) / SUM(Sales) * 100, 2)
    AS Profit_Margin
FROM sales
GROUP BY Category
ORDER BY Profit_Margin DESC;

-- 10. Category-wise Revenue Contribution
SELECT
    Category,
    SUM(Sales) AS Total_Revenue,
    ROUND(
        SUM(Sales) * 100 /
        (SELECT SUM(Sales) FROM sales), 2
    ) AS Revenue_Contribution
FROM sales
GROUP BY Category
ORDER BY Revenue_Contribution DESC;