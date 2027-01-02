def total_replacements(ranks):
    best = ranks[0]
    count = 0
    for r in ranks:
        if r < best:
            best = r
            count += 1
    return count
