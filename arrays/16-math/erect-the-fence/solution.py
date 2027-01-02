def outer_trees(trees: list[list[int]]) -> list[list[int]]:
    points = sorted(map(tuple, trees))

    def chain(sequence):
        hull = []
        for x, y in sequence:
            while len(hull) > 1:
                (ax, ay), (bx, by) = hull[-2], hull[-1]
                if (bx - ax) * (y - ay) - (by - ay) * (x - ax) >= 0:
                    break
                hull.pop()
            hull.append((x, y))
        return hull

    return [list(p) for p in set(chain(points)) | set(chain(reversed(points)))]
