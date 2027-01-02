from collections import Counter

def share_candies(candies, k):
    count = Counter(candies[k:])
    best = len(count)
    for i in range(k, len(candies)):
        count[candies[i - k]] += 1
        count[candies[i]] -= 1
        if not count[candies[i]]:
            del count[candies[i]]
        best = max(best, len(count))
    return best
