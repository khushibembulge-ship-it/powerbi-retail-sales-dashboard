let
    Source = Excel.Workbook(File.Contents("cleaned_sales_sheet_fixed.xlsx"), null, true),
    Cleaned_Sales_Sheet = Source{[Item="Cleaned_Sales",Kind="Sheet"]}[Data],
    #"Promoted Headers" = Table.PromoteHeaders(Cleaned_Sales_Sheet, [PromoteAllScalars=true]),
    #"Changed Type" = Table.TransformColumnTypes(#"Promoted Headers",{
        {"Order_ID", type text},
        {"Date", Int64.Type},
        {"Month_Number", Int64.Type},
        {"Month_Name", type text},
        {"Product_Name", type text},
        {"Category", type text},
        {"Region", type text},
        {"Quantity", Int64.Type},
        {"Unit_Price_INR", Int64.Type},
        {"Total_Sales_INR", Int64.Type},
        {"Profit_INR", Int64.Type}
    })
in
    #"Changed Type"
