def min_cost(nums: list[int], queries: list[list[int]]) -> list[int]:
    n = len(nums)

    def closest(i):
        if i == 0:
            return 1
        if i == n - 1 or nums[i] - nums[i - 1] <= nums[i + 1] - nums[i]:
            return i - 1
        return i + 1

    ahead, back = [0], [0]
    for i in range(n - 1):
        gap = nums[i + 1] - nums[i]
        ahead.append(ahead[-1] + (1 if closest(i) == i + 1 else gap))
        back.append(back[-1] + (1 if closest(i + 1) == i else gap))
    return [ahead[r] - ahead[l] if l <= r else back[l] - back[r] for l, r in queries]
