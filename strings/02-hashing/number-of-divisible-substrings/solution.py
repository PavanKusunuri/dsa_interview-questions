def count_divisible_substrings(word: str) -> int:
    groups = ["ab", "cde", "fgh", "ijk", "lmn", "opq", "rst", "uvw", "xyz"]
    value = {c: v for v, group in enumerate(groups, 1) for c in group}
    total = 0
    for i in range(len(word)):
        running = 0
        for length, c in enumerate(word[i:], 1):
            running += value[c]
            total += running % length == 0
    return total
