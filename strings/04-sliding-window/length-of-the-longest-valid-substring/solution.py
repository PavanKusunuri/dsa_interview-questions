def longest_valid_substring(word: str, forbidden: list[str]) -> int:
    banned = set(forbidden)
    longest = max(map(len, banned))
    left = best = 0
    for right in range(len(word)):
        for start in range(right, max(left, right - longest + 1) - 1, -1):
            if word[start:right + 1] in banned:
                left = start + 1
                break
        best = max(best, right - left + 1)
    return best
