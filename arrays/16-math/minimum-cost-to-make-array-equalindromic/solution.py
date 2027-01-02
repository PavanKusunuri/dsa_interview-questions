def minimum_cost(nums: list[int]) -> int:
    s = sorted(nums)
    median = s[len(s) // 2]

    def nearest(x, step):
        while str(x) != str(x)[::-1]:
            x += step
        return x

    return min(sum(abs(v - p) for v in s) for p in (nearest(median, -1), nearest(median, 1)))
