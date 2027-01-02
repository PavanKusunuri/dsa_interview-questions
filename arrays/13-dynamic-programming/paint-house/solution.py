def min_cost(costs):
    red = blue = green = 0
    for r, b, g in costs:
        red, blue, green = r + min(blue, green), b + min(red, green), g + min(red, blue)
    return min(red, blue, green)
