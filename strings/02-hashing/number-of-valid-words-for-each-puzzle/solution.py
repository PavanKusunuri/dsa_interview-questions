from collections import Counter

def find_num_of_valid_words(words: list[str], puzzles: list[str]) -> list[int]:
    def mask(text: str) -> int:
        bits = 0
        for c in text:
            bits |= 1 << (ord(c) - ord("a"))
        return bits

    count = Counter(mask(w) for w in words)
    result = []
    for puzzle in puzzles:
        first, rest = mask(puzzle[0]), mask(puzzle[1:])
        sub, total = rest, 0
        while True:
            total += count[sub | first]
            if not sub:
                break
            sub = (sub - 1) & rest
        result.append(total)
    return result
