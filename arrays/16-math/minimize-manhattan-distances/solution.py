def minimum_distance(points: list[list[int]]) -> int:
    u = [x + y for x, y in points]
    v = [x - y for x, y in points]
    candidates = {pick(range(len(points)), key=values.__getitem__) for values in (u, v) for pick in (min, max)}

    def spread(values, skip):
        rest = values[:skip] + values[skip + 1:]
        return max(rest) - min(rest)

    return min(max(spread(u, i), spread(v, i)) for i in candidates)
