from collections import defaultdict

def count_special_integers(nums: list[int]) -> int:
    where = defaultdict(list)
    for i, x in enumerate(nums):
        where[x].append(i)
    return sum(len(p) == 3 and p[1] - p[0] == p[2] - p[1] for p in where.values())
