def find_substring_in_wrapround_string(s: str) -> int:
    longest: dict[str, int] = {}
    run = 0
    for i, c in enumerate(s):
        run = run + 1 if i and (ord(c) - ord(s[i - 1])) % 26 == 1 else 1
        longest[c] = max(longest.get(c, 0), run)
    return sum(longest.values())
