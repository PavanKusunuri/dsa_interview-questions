def num_factored_binary_trees(arr: list[int]) -> int:
    ways = {}
    for x in sorted(arr):
        ways[x] = 1 + sum(ways[a] * ways[x // a] for a in ways if x % a == 0 and x // a in ways)
    return sum(ways.values()) % (10**9 + 7)
