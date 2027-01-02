def delete_and_earn(nums: list[int]) -> int:
    points = [0] * (max(nums) + 1)
    for x in nums:
        points[x] += x
    two_back = one_back = 0
    for p in points:
        two_back, one_back = one_back, max(one_back, two_back + p)
    return one_back
