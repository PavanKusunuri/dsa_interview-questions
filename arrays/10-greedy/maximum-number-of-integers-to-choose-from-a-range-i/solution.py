def max_count(banned: list[int], n: int, max_sum: int) -> int:
    bad = set(banned)
    count = total = 0
    for x in range(1, n + 1):
        if x in bad:
            continue
        total += x
        if total > max_sum:
            break
        count += 1
    return count
