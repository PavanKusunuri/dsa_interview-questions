def total_distance(s: str) -> int:
    place = {c: (r, i) for r, row in enumerate(("qwertyuiop", "asdfghjkl", "zxcvbnm")) for i, c in enumerate(row)}
    total, at = 0, place["a"]
    for c in s:
        total += abs(place[c][0] - at[0]) + abs(place[c][1] - at[1])
        at = place[c]
    return total
