def count_equal_012(s: str) -> int:
    count = [0, 0, 0]
    seen = {(0, 0): 1}
    total = 0
    for c in s:
        count[int(c)] += 1
        key = (count[0] - count[1], count[1] - count[2])
        total += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    return total
