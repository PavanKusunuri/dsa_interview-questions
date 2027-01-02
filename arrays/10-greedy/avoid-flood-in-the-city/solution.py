from bisect import bisect_right

def avoid_flood(rains: list[int]) -> list[int]:
    result = [1] * len(rains)
    full, dry = {}, []
    for day, lake in enumerate(rains):
        if not lake:
            dry.append(day)
            continue
        result[day] = -1
        if lake in full:
            i = bisect_right(dry, full[lake])
            if i == len(dry):
                return []
            result[dry.pop(i)] = lake
        full[lake] = day
    return result
