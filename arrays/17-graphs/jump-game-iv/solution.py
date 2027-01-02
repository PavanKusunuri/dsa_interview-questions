from collections import defaultdict

def min_jumps(arr: list[int]) -> int:
    groups = defaultdict(list)
    for i, x in enumerate(arr):
        groups[x].append(i)
    frontier, seen, steps = [0], {0}, 0
    while frontier:
        following = []
        for i in frontier:
            if i == len(arr) - 1:
                return steps
            for j in [i - 1, i + 1] + groups.pop(arr[i], []):
                if 0 <= j < len(arr) and j not in seen:
                    seen.add(j)
                    following.append(j)
        frontier, steps = following, steps + 1
