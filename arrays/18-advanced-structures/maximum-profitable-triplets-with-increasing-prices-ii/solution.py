from math import inf

def max_profit(prices, profits):
    top = max(prices)

    def sweep(items, flip):
        tree = [-inf] * (top + 1)
        found = []
        for price, profit in items:
            key = top + 1 - price if flip else price
            i = key - 1
            best = -inf
            while i:
                best = max(best, tree[i])
                i &= i - 1
            found.append(best)
            i = key
            while i <= top:
                tree[i] = max(tree[i], profit)
                i += i & -i
        return found

    items = list(zip(prices, profits))
    left = sweep(items, False)
    right = sweep(items[::-1], True)[::-1]
    return max(-1, max(a + p + b for a, p, b in zip(left, profits, right)))
