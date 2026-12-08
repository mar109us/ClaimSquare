using System.Text.Json;                            
                                                     
namespace ClaimSquare;                             
                                                     
public static class SquareStorage {                
    private const string FilePath = "squares.json";
                                                     
    public static List<Square> Load() {            
        if (!File.Exists(FilePath)) return new List<Square>();                                    
        string json = File.ReadAllText(FilePath);  
        List<Square>? squares = JsonSerializer.Deserialize<List<Square>>(json);    
        if (squares == null) return new List<Square>();                                    
        return squares;                            
    }                                              
                                                     
    public static void Save(List<Square> squares) {
        string json = JsonSerializer.Serialize(squares);                 
        File.WriteAllText(FilePath, json);         
    }                                              
}