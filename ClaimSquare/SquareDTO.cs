namespace ClaimSquare;

public class SquareDTO {
    public int Index { get; }
    public string Color { get; }
    public SquareDTO(Square square) {
        Index = square.Index;
        Color = square.Color;
    }
}