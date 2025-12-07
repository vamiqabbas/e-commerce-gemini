using Ecommerce.Api.Models;

namespace Ecommerce.Api.Data;

public static class DbInitializer
{
    public static void Initialize(EcommerceDbContext context)
    {
        context.Database.EnsureCreated();

        if (context.Products.Any())
        {
            return;   // DB has been seeded
        }

        // Create Admin/Seller User
        var seller = new User
        {
            Username = "admin",
            Email = "admin@luxe.com",
            PasswordHash = Convert.ToBase64String(System.Text.Encoding.UTF8.GetBytes("password")), // Demo hash
            Role = "Seller"
        };
        
        context.Users.Add(seller);
        context.SaveChanges();

        // Add Products
        var products = new Product[]
        {
            new Product
            {
                Name = "Midnight Velvet Blazer",
                Description = "Premium velvet blazer in deep midnight blue. Perfect for evening events.",
                Price = 199.99M,
                StockQuantity = 50,
                Category = "Outerwear",
                ImageUrl = "",
                SellerId = seller.Id
            },
            new Product
            {
                Name = "Silk Noir Dress",
                Description = "Elegant black silk dress with a modern cut.",
                Price = 249.50M,
                StockQuantity = 20,
                Category = "Dresses",
                ImageUrl = "",
                SellerId = seller.Id
            },
            new Product
            {
                Name = "Urban Leather Jacket",
                Description = "Genuine leather jacket with a distressed finish.",
                Price = 350.00M,
                StockQuantity = 15,
                Category = "Outerwear",
                ImageUrl = "",
                SellerId = seller.Id
            }
        };

        context.Products.AddRange(products);
        context.SaveChanges();
    }
}
