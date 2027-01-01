def longest_almost_palindrome(s: str) -> int:
    n = len(s)

    def expand(left: int, right: int) -> tuple[int, int]:
        while left >= 0 and right < n and s[left] == s[right]:
            left, right = left - 1, right + 1
        return left, right

    best = 0
    for centre in range(2 * n - 1):
        left, right = expand(centre // 2, (centre + 1) // 2)
        for skipped in ((left - 1, right), (left, right + 1)):
            a, b = expand(*skipped)
            best = max(best, min(n, b - a - 1))
    return best
