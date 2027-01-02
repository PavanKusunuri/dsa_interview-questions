def num_k_len_substr_no_repeats(s: str, k: int) -> int:
    last: dict[str, int] = {}
    start = count = 0
    for i, c in enumerate(s):
        start = max(start, last.get(c, -1) + 1)
        last[c] = i
        count += i - start + 1 >= k
    return count
