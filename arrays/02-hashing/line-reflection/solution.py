def is_reflected(points):
    xs = [x for x, _ in points]
    total = min(xs) + max(xs)
    seen = {(x, y) for x, y in points}
    return all((total - x, y) in seen for x, y in seen)
