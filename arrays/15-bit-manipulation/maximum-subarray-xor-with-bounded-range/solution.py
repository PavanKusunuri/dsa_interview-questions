from collections import deque
from itertools import accumulate

def max_xor(nums: list[int], k: int) -> int:
    children = [[0, 0]]
    alive = [0]

    def change(value, step):
        node = 0
        for bit in range(14, -1, -1):
            side = value >> bit & 1
            if not children[node][side]:
                children[node][side] = len(children)
                children.append([0, 0])
                alive.append(0)
            node = children[node][side]
            alive[node] += step

    prefix = [0, *accumulate(nums, lambda a, b: a ^ b)]
    low, high = deque(), deque()
    best = left = 0
    for right, x in enumerate(nums):
        change(prefix[right], 1)
        while low and nums[low[-1]] >= x:
            low.pop()
        low.append(right)
        while high and nums[high[-1]] <= x:
            high.pop()
        high.append(right)
        while nums[high[0]] - nums[low[0]] > k:
            change(prefix[left], -1)
            left += 1
            if low[0] < left:
                low.popleft()
            if high[0] < left:
                high.popleft()
        target = prefix[right + 1]
        node = value = 0
        for bit in range(14, -1, -1):
            want = 1 - (target >> bit & 1)
            child = children[node][want]
            if child and alive[child]:
                value |= 1 << bit
                node = child
            else:
                node = children[node][1 - want]
        best = max(best, value)
    return best
