from collections import Counter

def find_shortest_sub_array(nums: list[int]) -> int:
    first, last, count = {}, {}, Counter(nums)
    for i, x in enumerate(nums):
        first.setdefault(x, i)
        last[x] = i
    degree = max(count.values())
    return min(last[x] - first[x] + 1 for x in count if count[x] == degree)
