from collections import deque

def count_non_decreasing_subarrays(nums: list[int], k: int) -> int:
    a = nums[::-1]
    window = deque()
    total = cost = left = 0
    for right, x in enumerate(a):
        while window and a[window[-1]] < x:
            i = window.pop()
            start = window[-1] if window else left - 1
            cost += (i - start) * (x - a[i])
        window.append(right)
        while cost > k:
            cost -= a[window[0]] - a[left]
            if window[0] == left:
                window.popleft()
            left += 1
        total += right - left + 1
    return total
