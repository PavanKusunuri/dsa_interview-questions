def halves_are_alike(s: str) -> bool:
    half = len(s) // 2
    vowels = set("aeiouAEIOU")
    return sum(c in vowels for c in s[:half]) == sum(c in vowels for c in s[half:])
