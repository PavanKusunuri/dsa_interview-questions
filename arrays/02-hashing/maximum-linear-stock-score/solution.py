from collections import Counter

def max_score(prices):
    total = Counter()
    for i, p in enumerate(prices):
        total[p - i] += p
    return max(total.values())
