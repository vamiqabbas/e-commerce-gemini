namespace Ecommerce.Api.Dtos;

public record ProductDto(string Name, string Description, decimal Price, int StockQuantity, string ImageUrl, string Category);
public record ProductResponseDto(int Id, string Name, string Description, decimal Price, int StockQuantity, string ImageUrl, string Category, string SellerName);
