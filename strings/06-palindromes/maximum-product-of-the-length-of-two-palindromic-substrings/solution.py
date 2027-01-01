from itertools import accumulate

def max_product_two_palindromes(s: str) -> int:
    n = len(s)
    radius, left, right = [0] * n, 0, -1
    for i in range(n):
        r = min(radius[left + right - i], right - i) if i <= right else 0
        while i - r - 1 >= 0 and i + r + 1 < n and s[i - r - 1] == s[i + r + 1]:
            r += 1
        radius[i] = r
        if i + r > right:
            left, right = i - r, i + r

    def best_up_to(radii: list[int]) -> list[int]:
        ends = [1] * n
        for i, r in enumerate(radii):
            ends[i + r] = max(ends[i + r], 2 * r + 1)
        for j in range(n - 2, -1, -1):
            ends[j] = max(ends[j], ends[j + 1] - 2)
        return list(accumulate(ends, max))

    before = best_up_to(radius)
    after = best_up_to(radius[::-1])[::-1]
    return max(before[i] * after[i + 1] for i in range(n - 1))
