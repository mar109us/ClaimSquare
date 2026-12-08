namespace ClaimSquare;

public static class BoardRules {
    private const int SquareCount = 500 * 500;

    public static bool IsValidIndex(int index) {
        if (index < 0) return false;
        if (index >= SquareCount) return false;
        return true;
    }
}
