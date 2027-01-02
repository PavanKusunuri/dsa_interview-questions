def max_count(banned, n, maxSum):
    total = 0
    previous = 0
    for bad in sorted(set(x for x in banned if x <= n)) + [n + 1]:
        low, high = 0, bad - previous - 1
        while low < high:
            mid = (low + high + 1) // 2
            if mid * (2 * previous + mid + 1) // 2 <= maxSum:
                low = mid
            else:
                high = mid - 1
        total += low
        maxSum -= low * (2 * previous + low + 1) // 2
        previous = bad
    return total
