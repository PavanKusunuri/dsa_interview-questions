from bisect import insort
from collections import defaultdict
from math import isqrt

def maximum_count(nums: list[int], queries: list[list[int]]) -> list[int]:
    limit = 10**5
    prime = [False, False] + [True] * (limit - 1)
    for p in range(2, isqrt(limit) + 1):
        if prime[p]:
            prime[p * p::p] = [False] * len(range(p * p, limit + 1, p))
    n = len(nums)
    nums = nums[:]
    best, added = [0] * (4 * n), [0] * (4 * n)

    def update(node, low, high, left, right, change):
        if right < low or high < left:
            return
        if left <= low and high <= right:
            added[node] += change
            best[node] += change
            return
        mid = (low + high) // 2
        update(2 * node, low, mid, left, right, change)
        update(2 * node + 1, mid + 1, high, left, right, change)
        best[node] = added[node] + max(best[2 * node], best[2 * node + 1])

    places = defaultdict(list)
    for i, x in enumerate(nums):
        if prime[x]:
            places[x].append(i)
    distinct = 0

    def count(p, sign):
        nonlocal distinct
        where = places.get(p)
        if not where:
            return
        distinct += sign
        if where[0] < where[-1]:
            update(1, 1, n - 1, where[0] + 1, where[-1], sign)

    for p in list(places):
        count(p, 1)
    result = []
    for i, value in queries:
        old = nums[i]
        if old != value:
            if prime[old]:
                count(old, -1)
                places[old].remove(i)
                count(old, 1)
            nums[i] = value
            if prime[value]:
                count(value, -1)
                insort(places[value], i)
                count(value, 1)
        result.append(distinct + best[1])
    return result
