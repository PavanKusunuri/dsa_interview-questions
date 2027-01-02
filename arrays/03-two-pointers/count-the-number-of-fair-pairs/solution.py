def count_fair_pairs(nums: list[int], lower: int, upper: int) -> int:
    s = sorted(nums)

    def below(limit):
        i, j, total = 0, len(s) - 1, 0
        while i < j:
            if s[i] + s[j] < limit:
                total += j - i
                i += 1
            else:
                j -= 1
        return total

    return below(upper + 1) - below(lower)
