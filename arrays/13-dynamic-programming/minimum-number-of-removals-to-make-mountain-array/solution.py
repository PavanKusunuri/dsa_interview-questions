from bisect import bisect_left

def minimum_mountain_removals(nums: list[int]) -> int:
    def lengths(values):
        tails, result = [], []
        for x in values:
            i = bisect_left(tails, x)
            tails[i:i + 1] = [x]
            result.append(i + 1)
        return result

    up = lengths(nums)
    down = lengths(nums[::-1])[::-1]
    return len(nums) - max(a + b - 1 for a, b in zip(up, down) if a > 1 and b > 1)
