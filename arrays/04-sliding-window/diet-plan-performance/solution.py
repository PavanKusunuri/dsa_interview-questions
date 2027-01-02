def diet_plan_performance(calories, k, lower, upper):
    total = sum(calories[:k - 1])
    points = 0
    for i in range(k - 1, len(calories)):
        total += calories[i]
        points += (total > upper) - (total < lower)
        total -= calories[i - k + 1]
    return points
