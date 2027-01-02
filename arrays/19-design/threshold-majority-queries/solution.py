from math import isqrt

def subarray_majority(nums: list[int], queries: list[list[int]]) -> list[int]:
    size = max(1, len(nums) // (isqrt(len(queries)) + 1))
    order = sorted(range(len(queries)), key=lambda i: (queries[i][0] // size, queries[i][1]))
    result = [-1] * len(queries)
    block = -1
    for i in order:
        left, right, threshold = queries[i]
        if left // size != block:
            block = left // size
            edge = (block + 1) * size - 1
            at = edge
            count = {}
            best = (0, 0)
        while at < right:
            at += 1
            v = nums[at]
            count[v] = count.get(v, 0) + 1
            best = max(best, (count[v], -v))
        extra = {}
        top = best
        for v in nums[left:min(right, edge) + 1]:
            extra[v] = extra.get(v, 0) + 1
            entry = (count.get(v, 0) + extra[v], -v)
            if entry > top:
                top = entry
        if top[0] >= threshold:
            result[i] = -top[1]
    return result
