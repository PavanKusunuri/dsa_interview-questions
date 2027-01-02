def can_make_equal(nums: list[int], k: int) -> bool:
    for target in (1, -1):
        flips = 0
        current = nums[0]
        for following in nums[1:]:
            if current != target:
                flips += 1
                following = -following
            current = following
        if current == target and flips <= k:
            return True
    return False
