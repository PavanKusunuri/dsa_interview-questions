def max_subarray(nums: list[int]) -> int:
    count = [0] * 1001

    def clashes(v):
        for a in range(1, 501):
            if count[a] and (count[a + v] or (a < v and count[v - a] > (2 * a == v))):
                return True
        return False

    best = left = 0
    for right, v in enumerate(nums):
        while clashes(v):
            count[nums[left]] -= 1
            left += 1
        count[v] += 1
        best = max(best, right - left + 1)
    return best
