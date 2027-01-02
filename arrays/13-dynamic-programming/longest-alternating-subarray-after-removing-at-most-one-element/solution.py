def longest_alternating(nums: list[int]) -> int:
    best = 1
    before = None
    up = down = 1
    kept_up = kept_down = 1
    for i in range(1, len(nums)):
        a, b = nums[i - 1], nums[i]
        new_up = down + 1 if b > a else 1
        new_down = up + 1 if b < a else 1
        cut_up = kept_down + 1 if b > a else 1
        cut_down = kept_up + 1 if b < a else 1
        if before:
            c, old_up, old_down = before
            if b > c:
                cut_up = max(cut_up, old_down + 1)
            if b < c:
                cut_down = max(cut_down, old_up + 1)
        before = (a, up, down)
        up, down, kept_up, kept_down = new_up, new_down, cut_up, cut_down
        best = max(best, up, down, kept_up, kept_down)
    return best
