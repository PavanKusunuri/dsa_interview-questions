def number_of_clean_rooms(room):
    m, n = len(room), len(room[0])
    moves = ((0, 1), (1, 0), (0, -1), (-1, 0))
    r = c = d = 0
    seen, cleaned = set(), set()
    while (r, c, d) not in seen:
        seen.add((r, c, d))
        cleaned.add((r, c))
        a, b = r + moves[d][0], c + moves[d][1]
        if 0 <= a < m and 0 <= b < n and not room[a][b]:
            r, c = a, b
        else:
            d = (d + 1) % 4
    return len(cleaned)
