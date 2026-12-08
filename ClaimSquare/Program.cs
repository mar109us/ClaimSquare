namespace ClaimSquare;

public class Program {
    public static void Main(string[] args) {
        var builder = WebApplication.CreateBuilder(args);
        builder.Services.AddAuthorization();
        builder.Services.AddOpenApi();
        var app = builder.Build();
        app.UseDefaultFiles();
        app.UseStaticFiles();

        var data = SquareStorage.Load();
        var dataLock = new Lock();

        app.MapGet("/data", () => {
            lock (dataLock) {
                var result = new List<SquareDTO>();
                foreach (Square dataResult in data)
                    result.Add(new SquareDTO(dataResult));
                return result;
            }
        });

        app.MapPost("/data", (AddSquare request) => {
            if (!BoardRules.IsValidIndex(request.Index)) {
                return Results.BadRequest("Index må være et tall fra 0 til 249999");
            }
            if (!ColorRules.IsValid(request.Color)) {
                return Results.BadRequest("Fargen må skrives som #rrggbb, for eksempel #ff0000");
            }
            lock (dataLock) {
                foreach (var dataResult in data) {
                    if (dataResult.Index == request.Index) {
                        return Results.Conflict("Denne square er claimet allerede");
                    }
                }
                data.Add(new Square {
                    Index = request.Index,
                    Color = request.Color,
                });
                SquareStorage.Save(data);
                return Results.NoContent();
            }
        });
        app.MapPut("/data/{index}", (int index, ChangeSquareColor request) => {
            if (!ColorRules.IsValid(request.Color)) {
                return Results.BadRequest("Fargen må skrives som #rrggbb, for eksempel #ff0000");
            }
            lock (dataLock) {
                foreach (var dataResult in data) {
                    if (dataResult.Index == index) {
                        dataResult.Color = request.Color;
                        SquareStorage.Save(data);
                        return Results.NoContent();
                    }
                }
                return Results.NotFound("Denne square er ikke claimet");
            }
        });
        app.MapDelete("/data/{index}", (int index) => {
            lock (dataLock) {
                foreach (var dataResult in data) {
                    if (dataResult.Index == index) {
                        data.Remove(dataResult);
                        SquareStorage.Save(data);
                        return Results.NoContent();
                    }
                }
                return Results.NotFound("Denne square er ikke claimet");
            }
        });
        app.Run();
    }
}
