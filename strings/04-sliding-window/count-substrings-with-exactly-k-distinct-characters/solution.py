def count_exactly_k(s: str, k: int) -> int:
    def at_most(limit: int) -> int:
        count: dict[str, int] = {}
        left = total = 0
        for right, c in enumerate(s):
            count[c] = count.get(c, 0) + 1
            while len(count) > limit:
                count[s[left]] -= 1
                if not count[s[left]]:
                    del count[s[left]]
                left += 1
            total += right - left + 1
        return total

    return at_most(k) - at_most(k - 1) if k > 0 else 0
