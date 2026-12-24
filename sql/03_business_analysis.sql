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

-- 11. Region-wise Sales Performance
SELECT
    Region,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit,
    COUNT(DISTINCT OrderID) AS Total_Orders
FROM sales
GROUP BY Region
ORDER BY Total_Revenue DESC;

-- 12. Top 5 States by Revenue
SELECT
    State,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit,
    ROUND(SUM(Profit) / SUM(Sales) * 100, 2)
    AS Profit_Margin
FROM sales
GROUP BY State
ORDER BY Total_Revenue DESC
LIMIT 5;

-- 13. Loss-Making States
SELECT
    State,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit
FROM sales
GROUP BY State
HAVING SUM(Profit) < 0
ORDER BY Total_Profit ASC;

-- 14. Top 5 Cities by Average Order Value
SELECT
    City,
    COUNT(DISTINCT OrderID) AS Total_Orders,
    SUM(Sales) AS Total_Revenue,
    ROUND(SUM(Sales) / COUNT(DISTINCT OrderID), 2)
    AS Average_Order_Value
FROM sales
GROUP BY City
ORDER BY Average_Order_Value DESC
LIMIT 5;

-- 15. Maharashtra vs Madhya Pradesh
-- Category-wise Performance Comparison
SELECT
    State,
    Category,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit,
    ROUND(SUM(Profit) / SUM(Sales) * 100, 2)
    AS Profit_Margin
FROM sales
WHERE State IN ('Maharashtra', 'Madhya Pradesh')
GROUP BY State, Category
ORDER BY State, Total_Profit DESC;

-- 16. Payment Method Performance
SELECT 
	PaymentMode,
    COUNT(DISTINCT OrderID) AS Total_Orders,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit
FROM sales
GROUP BY PaymentMode
ORDER BY Total_Revenue DESC;

-- 17. Orders with Multiple Payment Methods
SELECT COUNT(*) AS Multiple_Payment_Orders
FROM(
	SELECT OrderID
    FROM sales
    GROUP BY OrderID
    HAVING COUNT(DISTINCT PaymentMode) > 1
) AS MultiplePayments;

-- 18. Payment-wise Profit Margin
SELECT
	PaymentMode,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit,
    ROUND(SUM(Profit) / SUM(Sales) * 100,2)
    AS Profit_Margin
From sales
GROUP BY PaymentMode
ORDER BY Profit_Margin DESC;

--19. Payment Method Revenue Contribution
SELECT
	PaymentMode,
    SUM(Sales) AS Total_Revenue,
    ROUND(
		SUM(Sales) * 100 /
        (SELECT SUM(Sales) FROM sales), 2
	) AS Revenue_Contribution
FROM sales
GROUP BY PaymentMode
ORDER BY Revenue_Contribution DESC;

-- 20. State-wise UPI vs COD Analysis
SELECT
    State,
    SUM(CASE
        WHEN PaymentMode = 'UPI' THEN Sales
        ELSE 0
    END) AS UPI_Revenue,

    SUM(CASE
        WHEN PaymentMode = 'COD' THEN Sales
        ELSE 0
    END) AS COD_Revenue

FROM sales
GROUP BY State
ORDER BY UPI_Revenue DESC;

-- 21. Monthly Sales Performance
SELECT
	Period,
    SUM(Sales) AS Monthly_Revenue,
    SUM(Profit) AS Monthly_Profit,
    COUNT(DISTINCT OrderID) AS Total_Orders
FROM sales
GROUP BY Period
ORDER BY Period ASC;

-- 22. quarterly Business Performance
SELECT
	Quarter,
    SUM(Sales) As Total_Revenue,
    SUM(Profit) AS Total_Profit,
    SUM(Units) AS Total_Units,
    ROUND(SUM(Profit) / SUM(Sales) * 100,2)
    AS Profit_Margin
FROM sales
GROUP BY Quarter
ORDER BY Quarter;

-- 23. Month-on-Month Revenue Growth
WITH MonthlySales AS (
    SELECT
        Period,
        SUM(Sales) AS Revenue
    FROM sales
    GROUP BY Period
),

PreviousSales AS (
    SELECT
        Period,
        Revenue,
        LAG(Revenue) OVER (ORDER BY Period)
        AS Previous_Revenue
    FROM MonthlySales
)

SELECT
    Period,
    Revenue,
    Previous_Revenue,
    ROUND(
        (Revenue - Previous_Revenue) * 100
        / NULLIF(Previous_Revenue, 0), 2
    ) AS Growth_Percentage
FROM PreviousSales
ORDER BY Period;

-- 24. Cumulative Revenue
WITH MonthlySales AS (
    SELECT
        Period,
        SUM(Sales) AS Monthly_Revenue
    FROM sales
    GROUP BY Period
)

SELECT
    Period,
    Monthly_Revenue,
    SUM(Monthly_Revenue) OVER (
        ORDER BY Period
        ROWS BETWEEN UNBOUNDED PRECEDING
        AND CURRENT ROW
    ) AS Cumulative_Revenue
FROM MonthlySales
ORDER BY Period;

-- 25. Ranking Months by Profitability
WITH MonthlyProfit AS (
    SELECT
        Period,
        SUM(Sales) AS Total_Revenue,
        SUM(Profit) AS Total_Profit
    FROM sales
    GROUP BY Period
)

SELECT
    Period,
    Total_Revenue,
    Total_Profit,
    RANK() OVER (
        ORDER BY Total_Profit DESC
    ) AS Profit_Rank
FROM MonthlyProfit
ORDER BY Profit_Rank;