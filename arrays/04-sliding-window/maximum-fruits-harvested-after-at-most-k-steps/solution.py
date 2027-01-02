def max_total_fruits(fruits: list[list[int]], start_pos: int, k: int) -> int:
    left = total = best = 0
    for right, (position, amount) in enumerate(fruits):
        total += amount
        while left <= right:
            first = fruits[left][0]
            if position - first + min(abs(start_pos - first), abs(position - start_pos)) <= k:
                break
            total -= fruits[left][1]
            left += 1
        best = max(best, total)
    return best
