def count_odd_letters(n: int) -> int:
    words = "zero one two three four five six seven eight nine".split()
    odd: set = set()
    for digit in str(n):
        for c in words[int(digit)]:
            odd ^= {c}
    return len(odd)
