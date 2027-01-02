from itertools import accumulate
from random import randrange

def valid_subarrays(nums: list[int], k: int, queries: list[list[int]]) -> list[bool]:
    code = {x: randrange(1, 1 << 60) for x in set(nums)}
    parity = [0, *accumulate((code[x] for x in nums), lambda a, b: a ^ b)]
    n = len(nums)
    tree = [0] * (n + 1)

    def add(i, change):
        i += 1
        while i <= n:
            tree[i] += change
            i += i & -i

    def prefix(i):
        total = 0
        while i:
            total += tree[i]
            i &= i - 1
        return total

    result = [False] * len(queries)
    last = {}
    done = 0
    for i in sorted(range(len(queries)), key=lambda i: queries[i][1]):
        left, right = queries[i]
        while done <= right:
            x = nums[done]
            if x in last:
                add(last[x], -1)
            last[x] = done
            add(done, 1)
            done += 1
        result[i] = parity[right + 1] == parity[left] and prefix(right + 1) - prefix(left) == k
    return result
