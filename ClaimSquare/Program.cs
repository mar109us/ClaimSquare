namespace ClaimSquare;

public class Program {
    public static void Main(string[] args) {
        var builder = WebApplication.CreateBuilder(args);
        builder.Services.AddAuthorization();
        builder.Services.AddOpenApi();
        var app = builder.Build();
        app.UseDefaultFiles();                                 
        app.UseStaticFiles(); 
        
        app.Run();
    }
}