# Retail Sales Dashboard (Power BI)

An interactive Power BI sales dashboard built using cleaned Q1 2026 retail transaction data (`cleaned_sales_sheet_fixed.xlsx`). It tracks revenue, profit, orders, regional performance, category share, and month-over-month sales growth.

## Key Features
- **Power Query Data Preparation:** Imported and transformed the `Cleaned_Sales (2)` table with properly typed columns (`Date`, `Month_Number`, `Month_Name`, `Region`, `Category`, `Total_Sales_INR`, `Profit_INR`).
- **3 KPI Cards:**
  - **Total Sales (INR):** ₹53K
  - **Total Profit (INR):** ₹16K
  - **Total Orders:** 12 (Distinct count of `Order_ID`)
- **4 Core Visuals (+ MoM Visual):**
  - **Sales by Region:** Clustered bar chart comparing revenue across East, North, South, and West.
  - **Sales by Category:** Donut chart breaking down share across Accessories, Peripherals, and Cables.
  - **Monthly Profit:** Column chart tracking profit across January, February, and March.
  - **Product Summary Table:** Quantity sold and total sales per product.
  - **MoM Sales Growth % Chart:** Visualizes month-over-month percentage growth.
- **Interactive Slicers:** Filter by **Region** and **Month_Name** to dynamically update all KPI cards and visuals together.

## DAX Measure (Stretch Goal)
Calculates month-over-month sales growth using `Month_Number`:

```dax
MoM Sales Growth % = 
VAR CurrentMonth = MAX('Cleaned_Sales (2)'[Month_Number])
VAR CurrentSales = SUM('Cleaned_Sales (2)'[Total_Sales_INR])
VAR PrevSales = 
    CALCULATE(
        SUM('Cleaned_Sales (2)'[Total_Sales_INR]),
        ALL('Cleaned_Sales (2)'[Month_Name], 'Cleaned_Sales (2)'[Month_Number]),
        'Cleaned_Sales (2)'[Month_Number] = CurrentMonth - 1
    )
RETURN
    IF(NOT ISBLANK(PrevSales) && PrevSales > 0, DIVIDE(CurrentSales - PrevSales, PrevSales))
