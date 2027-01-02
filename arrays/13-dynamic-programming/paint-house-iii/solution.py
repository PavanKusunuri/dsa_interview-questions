from math import inf

def min_cost(houses: list[int], cost: list[list[int]], m: int, n: int, target: int) -> int:
    states = {(0, 0): 0}  # (colour, blocks) -> cheapest
    for i in range(m):
        choices = [(houses[i], 0)] if houses[i] else [(c + 1, cost[i][c]) for c in range(n)]
        following = {}
        for (last, blocks), total in states.items():
            for colour, price in choices:
                count = blocks + (colour != last)
                if count <= target:
                    key = (colour, count)
                    following[key] = min(following.get(key, inf), total + price)
        states = following
    return min((v for (_, blocks), v in states.items() if blocks == target), default=-1)
