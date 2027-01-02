def min_distance(height, width, tree, squirrel, nuts):
    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    return sum(2 * dist(nut, tree) for nut in nuts) - max(dist(nut, tree) - dist(nut, squirrel) for nut in nuts)
