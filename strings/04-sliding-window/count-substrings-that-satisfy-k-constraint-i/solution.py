def count_k_constraint_substrings(s: str, k: int) -> int:
    count = [0, 0]
    left = total = 0
    for right, c in enumerate(s):
        count[int(c)] += 1
        while min(count) > k:
            count[int(s[left])] -= 1
            left += 1
        total += right - left + 1
    return total
