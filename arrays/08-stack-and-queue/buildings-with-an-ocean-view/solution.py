def find_buildings(heights):
    tallest = 0
    result = []
    for i in range(len(heights) - 1, -1, -1):
        if heights[i] > tallest:
            result.append(i)
            tallest = heights[i]
    return result[::-1]
