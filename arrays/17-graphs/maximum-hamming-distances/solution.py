def max_hamming_distances(nums, m):
    distance = [-1] * (1 << m)
    queue = []
    for x in nums:
        if distance[x] < 0:
            distance[x] = 0
            queue.append(x)
    for x in queue:
        for bit in range(m):
            y = x ^ (1 << bit)
            if distance[y] < 0:
                distance[y] = distance[x] + 1
                queue.append(y)
    full = (1 << m) - 1
    return [m - distance[x ^ full] for x in nums]
