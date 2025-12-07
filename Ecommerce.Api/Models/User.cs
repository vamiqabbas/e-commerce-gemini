namespace Ecommerce.Api.Models;

public class User
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Role { get; set; } = "Buyer"; // "Buyer" or "Seller"
    
    public List<Product> Products { get; set; } = new List<Product>();
}
