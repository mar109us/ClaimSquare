namespace ClaimSquare;

public static class ColorRules {
    public static bool IsValid(string? color) {
        if (color == null) return false;
        if (color.Length != 7) return false;
        if (color[0] != '#') return false;
        for (int position = 1; position < color.Length; position++) {
            if (!char.IsAsciiHexDigit(color[position])) return false;
        }
        return true;
    }
}
