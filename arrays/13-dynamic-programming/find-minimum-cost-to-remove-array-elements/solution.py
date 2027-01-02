def min_cost(nums: list[int]) -> int:
    n = len(nums)
    last = n if n % 2 == 0 else n - 1
    best = [0] * n
    start = last - 1 if last % 2 else last
    for i in range(n if n % 2 else n - 1, 0, -2):
        grown = [0] * n
        for carried in range(i):
            a = nums[carried]
            if i >= n:
                grown[carried] = a
            elif i == n - 1:
                grown[carried] = max(a, nums[i])
            else:
                b, c = nums[i], nums[i + 1]
                grown[carried] = min(
                    max(b, c) + best[carried],
                    max(a, c) + best[i],
                    max(a, b) + best[i + 1],
                )
        best = grown
    return best[0]
