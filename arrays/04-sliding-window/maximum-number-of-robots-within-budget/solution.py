from collections import deque

def maximum_robots(charge_times: list[int], running_costs: list[int], budget: int) -> int:
    window = deque()
    left = total = best = 0
    for right, cost in enumerate(running_costs):
        total += cost
        while window and charge_times[window[-1]] <= charge_times[right]:
            window.pop()
        window.append(right)
        while window and charge_times[window[0]] + (right - left + 1) * total > budget:
            total -= running_costs[left]
            if window[0] == left:
                window.popleft()
            left += 1
        best = max(best, right - left + 1)
    return best
