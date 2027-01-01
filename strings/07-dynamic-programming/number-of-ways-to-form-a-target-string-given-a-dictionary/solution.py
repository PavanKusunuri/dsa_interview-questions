from collections import Counter

def num_ways_form_target(words: list[str], target: str) -> int:
    mod = 1_000_000_007
    ways = [1] + [0] * len(target)
    for column in zip(*words):
        count = Counter(column)
        for j in range(len(target), 0, -1):
            ways[j] = (ways[j] + ways[j - 1] * count[target[j - 1]]) % mod
    return ways[-1]
