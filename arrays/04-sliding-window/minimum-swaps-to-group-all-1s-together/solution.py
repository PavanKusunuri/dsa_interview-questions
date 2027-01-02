def min_swaps(data):
    ones = sum(data)
    inside = best = sum(data[:ones])
    for i in range(ones, len(data)):
        inside += data[i] - data[i - ones]
        best = max(best, inside)
    return ones - best
