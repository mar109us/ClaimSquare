namespace ClaimSquare;

public class SquareDTO {
    public int Index { get; }
    public SquareDTO(Square square) {
        Index = square.Index;
    }
}