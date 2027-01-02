from itertools import combinations

def maximum_requests(n: int, requests: list[list[int]]) -> int:
    for size in range(len(requests), 0, -1):
        for chosen in combinations(requests, size):
            balance = [0] * n
            for a, b in chosen:
                balance[a] -= 1
                balance[b] += 1
            if not any(balance):
                return size
    return 0
