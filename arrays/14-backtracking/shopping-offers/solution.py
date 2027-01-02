from functools import lru_cache

def shopping_offers(price: list[int], special: list[list[int]], needs: list[int]) -> int:
    @lru_cache(None)
    def cost(left):
        best = sum(p * k for p, k in zip(price, left))
        for *items, total in special:
            rest = tuple(k - i for k, i in zip(left, items))
            if total < best and min(rest) >= 0:
                best = min(best, total + cost(rest))
        return best

    return cost(tuple(needs))
