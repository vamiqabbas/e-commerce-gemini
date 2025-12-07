using Microsoft.Data.Sqlite;

string dbPath = @"C:\Users\asus\.gemini\antigravity\scratch\E-commerce app\Ecommerce.Api\ecommerce.db";
using var connection = new SqliteConnection($"Data Source={dbPath}");
connection.Open();

Console.WriteLine($"Connected to database: {dbPath}");

// Inspect Users
Console.WriteLine("\n--- Users ---");
var userCmd = connection.CreateCommand();
userCmd.CommandText = "SELECT Id, Username, Email, Role FROM Users";
using (var reader = userCmd.ExecuteReader())
{
    if (!reader.HasRows) Console.WriteLine("No users found.");
    while (reader.Read())
    {
        Console.WriteLine($"Id: {reader.GetInt32(0)}, Username: {reader.GetString(1)}, Email: {reader.GetString(2)}, Role: {reader.GetString(3)}");
    }
}

// Inspect Products
Console.WriteLine("\n--- Products ---");
var productCmd = connection.CreateCommand();
productCmd.CommandText = "SELECT Id, Name, Price, StockQuantity FROM Products";
using (var reader = productCmd.ExecuteReader())
{
    if (!reader.HasRows) Console.WriteLine("No products found.");
    while (reader.Read())
    {
         Console.WriteLine($"Id: {reader.GetInt32(0)}, Name: {reader.GetString(1)}, Price: {reader.GetDecimal(2)}, Stock: {reader.GetInt32(3)}");
    }
}
