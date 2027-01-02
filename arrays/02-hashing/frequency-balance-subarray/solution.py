from collections import Counter

def get_length(nums: list[int]) -> int:
    best = 0
    for i in range(len(nums)):
        count, times = Counter(), Counter()
        for j in range(i, len(nums)):
            x = nums[j]
            c = count[x]
            if c:
                times[c] -= 1
                if not times[c]:
                    del times[c]
            count[x] = c + 1
            times[c + 1] += 1
            if len(count) == 1 or (len(times) == 2 and max(times) == 2 * min(times)):
                best = max(best, j - i + 1)
    return best
