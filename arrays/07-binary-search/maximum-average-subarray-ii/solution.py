def find_max_average(nums, k):
    def reachable(target):
        total = sum(nums[:k]) - target * k
        behind = lowest = 0
        if total >= 0:
            return True
        for i in range(k, len(nums)):
            total += nums[i] - target
            behind += nums[i - k] - target
            lowest = min(lowest, behind)
            if total >= lowest:
                return True
        return False

    low, high = min(nums), max(nums)
    while high - low > 1e-6:
        mid = (low + high) / 2
        if reachable(mid):
            low = mid
        else:
            high = mid
    return low
