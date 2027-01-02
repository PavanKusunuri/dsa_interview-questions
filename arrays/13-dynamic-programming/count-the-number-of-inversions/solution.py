def number_of_permutations(n: int, requirements: list[list[int]]) -> int:
    need = dict(requirements)
    top = max(need.values())
    ways = [1] + [0] * top
    for i in range(n):
        window, grown = 0, []
        for j in range(top + 1):
            window += ways[j]
            if j > i:
                window -= ways[j - i - 1]
            grown.append(window % (10**9 + 7))
        if i in need:
            grown = [v if j == need[i] else 0 for j, v in enumerate(grown)]
        ways = grown
    return ways[need[n - 1]]
