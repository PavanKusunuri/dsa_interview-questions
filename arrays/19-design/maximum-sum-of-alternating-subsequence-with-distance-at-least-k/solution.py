def max_alternating_sum(nums: list[int], k: int) -> int:
    top = max(nums)
    rising = [0] * (top + 1)
    falling = [0] * (top + 1)

    def update(tree, i, value):
        while i <= top:
            if value > tree[i]:
                tree[i] = value
            i += i & -i

    def query(tree, i):
        best = 0
        while i:
            if tree[i] > best:
                best = tree[i]
            i &= i - 1
        return best

    ended = []
    best = 0
    for i, x in enumerate(nums):
        if i >= k:
            up, down = ended[i - k]
            v = nums[i - k]
            update(falling, v, down)
            update(rising, top + 1 - v, up)
        up = x + query(falling, x - 1)
        down = x + query(rising, top - x)
        ended.append((up, down))
        best = max(best, up, down)
    return best
