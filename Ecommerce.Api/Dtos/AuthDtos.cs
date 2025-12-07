namespace Ecommerce.Api.Dtos;

public record RegisterDto(string Username, string Email, string Password, string Role = "Buyer");
public record LoginDto(string Email, string Password);
public record AuthResponseDto(string Token, string Username, string Role);
