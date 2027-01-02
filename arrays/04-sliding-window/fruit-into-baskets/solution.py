from collections import defaultdict

def total_fruit(fruits: list[int]) -> int:
    count, left, best = defaultdict(int), 0, 0
    for right, f in enumerate(fruits):
        count[f] += 1
        while len(count) > 2:
            count[fruits[left]] -= 1
            if not count[fruits[left]]:
                del count[fruits[left]]
            left += 1
        best = max(best, right - left + 1)
    return best
