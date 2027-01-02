def build_wall(height, width, bricks):
    MOD = 10**9 + 7
    rows = []

    def fill(position, joints):
        for brick in bricks:
            end = position + brick
            if end == width:
                rows.append(joints)
            elif end < width:
                fill(end, joints | 1 << end)

    fill(0, 0)
    allowed = [[j for j, b in enumerate(rows) if not a & b] for a in rows]
    ways = [1] * len(rows)
    for _ in range(height - 1):
        ways = [sum(ways[j] for j in allowed[i]) % MOD for i in range(len(rows))]
    return sum(ways) % MOD
