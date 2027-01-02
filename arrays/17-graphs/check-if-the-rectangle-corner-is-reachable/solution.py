def can_reach_corner(xCorner: int, yCorner: int, circles: list[list[int]]) -> bool:
    n = len(circles)
    parent = list(range(n + 2))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i, (x, y, r) in enumerate(circles):
        if x * x + y * y <= r * r or (x - xCorner) ** 2 + (y - yCorner) ** 2 <= r * r:
            return False
        if (x <= r and y <= yCorner) or (abs(y - yCorner) <= r and x <= xCorner):
            parent[find(i)] = find(n)
        if (y <= r and x <= xCorner) or (abs(x - xCorner) <= r and y <= yCorner):
            parent[find(i)] = find(n + 1)
        for j in range(i):
            a, b, s = circles[j]
            if (
                (x - a) ** 2 + (y - b) ** 2 <= (r + s) ** 2
                and x * s + a * r < (r + s) * xCorner
                and y * s + b * r < (r + s) * yCorner
            ):
                parent[find(i)] = find(j)
    return find(n) != find(n + 1)
