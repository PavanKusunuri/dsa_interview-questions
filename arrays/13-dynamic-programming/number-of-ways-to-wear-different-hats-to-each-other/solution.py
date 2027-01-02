from collections import defaultdict

def number_ways(hats: list[list[int]]) -> int:
    MOD = 10**9 + 7
    n = len(hats)
    likes = defaultdict(list)
    for person, owned in enumerate(hats):
        for hat in owned:
            likes[hat].append(person)
    ways = [1] + [0] * ((1 << n) - 1)
    for people in likes.values():
        for mask in range((1 << n) - 1, -1, -1):
            if ways[mask]:
                for p in people:
                    if not mask >> p & 1:
                        ways[mask | 1 << p] = (ways[mask | 1 << p] + ways[mask]) % MOD
    return ways[-1]
