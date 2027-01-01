def find_repeated_dna_sequences(s: str) -> list[str]:
    seen, repeated = set(), set()
    for i in range(len(s) - 9):
        window = s[i:i + 10]
        (repeated if window in seen else seen).add(window)
    return list(repeated)
