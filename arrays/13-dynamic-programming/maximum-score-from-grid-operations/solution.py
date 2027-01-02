from itertools import accumulate, pairwise

def maximum_score(grid: list[list[int]]) -> int:
    n = len(grid)
    columns = [[0, *accumulate(col)] for col in zip(*grid)]
    pick = [0] * (n + 1)
    skip = [0] * (n + 1)
    for left, right in pairwise(columns):
        new_pick, new_skip = [0] * (n + 1), [0] * (n + 1)
        for now in range(n + 1):
            for before in range(n + 1):
                if now > before:
                    value = skip[before] + left[now] - left[before]
                    new_pick[now] = max(new_pick[now], value)
                    new_skip[now] = max(new_skip[now], value)
                else:
                    value = pick[before] + right[before] - right[now]
                    new_pick[now] = max(new_pick[now], value)
                    new_skip[now] = max(new_skip[now], pick[before])
        pick, skip = new_pick, new_skip
    return max(pick)
