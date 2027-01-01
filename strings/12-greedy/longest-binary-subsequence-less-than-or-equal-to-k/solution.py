def longest_subsequence_at_most_k(s: str, k: int) -> int:
    value = length = 0
    for c in reversed(s):
        if c == "0":
            length += 1
        elif length < k.bit_length() and value + (1 << length) <= k:
            value += 1 << length
            length += 1
    return length
