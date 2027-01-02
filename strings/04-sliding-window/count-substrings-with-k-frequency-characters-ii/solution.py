def number_of_frequent_substrings(s: str, k: int) -> int:
    count: dict[str, int] = {}
    left = total = 0
    for c in s:
        count[c] = count.get(c, 0) + 1
        while count[c] >= k:
            count[s[left]] -= 1
            left += 1
        total += left
    return total
