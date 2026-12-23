CREATE DATABASE IF NOT EXISTS vyapaar_insights;
USE vyapaar_insights;

CREATE TABLE sales (
    LineID INT PRIMARY KEY,
    OrderID VARCHAR(25),
    OrderDate DATE,
    City VARCHAR(65),
    PaymentMode VARCHAR(30),
    Region VARCHAR(30),
    State VARCHAR(65),
    Category VARCHAR(40),
    Subcategory VARCHAR(65),
    Quarter CHAR(2),
    Sales DECIMAL(15,2),
    Profit DECIMAL(15,2),
    Units INT,
    Period CHAR(7),
    Weekday VARCHAR(12)
);

SHOW TABLES;

DESCRIBE sales;