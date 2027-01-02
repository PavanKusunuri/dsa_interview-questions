def count_good_subarrays(nums: list[int]) -> int:
    n = len(nums)

    def reach(order, ties):
        last = [-1 if order > 0 else n] * 30
        previous = {}
        edge = [0] * n
        for i in range(n)[::order]:
            x = nums[i]
            stop = -1 if order > 0 else n
            for bit in range(30):
                if not x >> bit & 1 and (last[bit] - stop) * order > 0:
                    stop = last[bit]
            if ties and x in previous and (previous[x] - stop) * order > 0:
                stop = previous[x]
            edge[i] = stop
            previous[x] = i
            for bit in range(30):
                if x >> bit & 1:
                    last[bit] = i
        return edge

    left = reach(1, True)
    right = reach(-1, False)
    return sum((i - left[i]) * (right[i] - i) for i in range(n))
