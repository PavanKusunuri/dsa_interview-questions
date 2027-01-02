def pour_water(heights, volume, k):
    for _ in range(volume):
        spot = k
        for step in (-1, 1):
            i = best = k
            while 0 <= i + step < len(heights) and heights[i + step] <= heights[i]:
                i += step
                if heights[i] < heights[best]:
                    best = i
            if best != k:
                spot = best
                break
        heights[spot] += 1
    return heights
