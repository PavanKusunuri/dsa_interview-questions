def reverse_matching_words(s: str) -> str:
    def vowels(w: str) -> int:
        return sum(c in "aeiou" for c in w)

    first, *rest = s.split(" ")
    target = vowels(first)
    return " ".join([first] + [w[::-1] if vowels(w) == target else w for w in rest])
