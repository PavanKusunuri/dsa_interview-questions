def length_of_longest_substring_k_distinct(s: str, k: int) -> int:
    count: dict[str, int] = {}
    left = best = 0
    for right, c in enumerate(s):
        count[c] = count.get(c, 0) + 1
        while len(count) > k:
            count[s[left]] -= 1
            if not count[s[left]]:
                del count[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best
