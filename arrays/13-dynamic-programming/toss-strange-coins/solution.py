def probability_of_heads(prob, target):
    ways = [1.0] + [0.0] * target
    for p in prob:
        for k in range(target, 0, -1):
            ways[k] = ways[k] * (1 - p) + ways[k - 1] * p
        ways[0] *= 1 - p
    return ways[target]
