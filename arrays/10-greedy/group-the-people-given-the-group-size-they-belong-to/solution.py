from collections import defaultdict

def group_the_people(group_sizes: list[int]) -> list[list[int]]:
    waiting = defaultdict(list)
    result = []
    for i, size in enumerate(group_sizes):
        waiting[size].append(i)
        if len(waiting[size]) == size:
            result.append(waiting.pop(size))
    return result
