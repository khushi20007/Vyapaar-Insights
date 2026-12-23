USE vyapaar_insights;

SELECT * FROM sales
LIMIT 10;

SELECT
    COUNT(*) AS Total_Records,
    COUNT(DISTINCT OrderID) AS Total_Orders,
    SUM(Sales) AS Total_Revenue,
    SUM(Profit) AS Total_Profit,
    SUM(Units) AS Total_Units
FROM sales;