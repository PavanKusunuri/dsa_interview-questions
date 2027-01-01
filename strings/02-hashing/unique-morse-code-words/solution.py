def unique_morse_representations(words: list[str]) -> int:
    codes = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..",
             "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-",
             "-.--", "--.."]
    return len({"".join(codes[ord(c) - ord("a")] for c in word) for word in words})
