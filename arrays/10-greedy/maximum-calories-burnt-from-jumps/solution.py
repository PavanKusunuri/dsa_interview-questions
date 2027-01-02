def max_calories_burnt(heights):
    order = sorted(heights)
    low, high = 0, len(order) - 1
    previous = total = 0
    for turn in range(len(order)):
        if turn % 2 == 0:
            current, high = order[high], high - 1
        else:
            current, low = order[low], low + 1
        total += (current - previous) ** 2
        previous = current
    return total
