namespace ClaimSquare;

public class Program {
    public static void Main(string[] args) {
        var builder = WebApplication.CreateBuilder(args);
        builder.Services.AddAuthorization();
        builder.Services.AddOpenApi();
        var app = builder.Build();
        app.UseDefaultFiles();                                 
        app.UseStaticFiles(); 
        
        var data = new List<Square> {
            new() { Index = 0},
            new() { Index = 1},
        };

        app.MapGet("/data", () => {
            var result = new List<SquareDTO>();
            foreach (Square dataResult in data)
                result.Add(new SquareDTO(dataResult));
            return result;
        });
        
        app.MapPost("/data", (AddSquare request) => {
            foreach (var dataResult in data) {
                if (dataResult.Index == request.Index) {
                    return Results.Conflict("Denne square er claimet allerede");
                }
            }
            data.Add(new Square {
                Index = request.Index,
            });
            return Results.NoContent();
        });
        app.MapDelete("/data/{index}", (int index) => {    
            foreach (var dataResult in data) {             
                if (dataResult.Index == index) {           
                    data.Remove(dataResult);               
                    return Results.NoContent();            
                }                                          
            }                                              
            return Results.NotFound("Denne square er ikke claimet");                                         
        });  
        app.Run();
    }
}