from collections import Counter

def kth_palindrome_rearrangement(s: str, k: int) -> str:
    n = len(s)
    half = Counter(s[:n // 2])
    letters = sorted(half)
    left = [half[c] for c in letters]

    def arrangements() -> int:
        result, placed = 1, 0
        for count in left:
            placed += count
            r = min(count, placed - count)
            ways = 1
            for i in range(r):
                ways = ways * (placed - i) // (i + 1)
                if ways > k:
                    return ways
            result *= ways
            if result > k:
                return result
        return result

    if arrangements() < k:
        return ""
    built = []
    for _ in range(n // 2):
        for i, c in enumerate(letters):
            if not left[i]:
                continue
            left[i] -= 1
            ways = arrangements()
            if ways >= k:
                built.append(c)
                break
            k -= ways
            left[i] += 1
    front = "".join(built)
    return front + s[n // 2:(n + 1) // 2] + front[::-1]
