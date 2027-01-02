from itertools import combinations

def maximize_square_area(m: int, n: int, hFences: list[int], vFences: list[int]) -> int:
    def distances(fences, edge):
        return {b - a for a, b in combinations(sorted([1, *fences, edge]), 2)}

    shared = distances(hFences, m) & distances(vFences, n)
    return max(shared) ** 2 % (10**9 + 7) if shared else -1
