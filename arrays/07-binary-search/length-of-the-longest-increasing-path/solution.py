from bisect import bisect_left

def max_path_length(coordinates: list[list[int]], k: int) -> int:
    px, py = coordinates[k]

    def longest(points):
        tails = []
        for _, y in sorted(points, key=lambda p: (p[0], -p[1])):
            i = bisect_left(tails, y)
            tails[i:i + 1] = [y]
        return len(tails)

    before = [(x, y) for x, y in coordinates if x < px and y < py]
    after = [(x, y) for x, y in coordinates if x > px and y > py]
    return longest(before) + 1 + longest(after)
