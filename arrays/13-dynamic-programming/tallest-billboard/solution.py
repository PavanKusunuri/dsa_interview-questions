def tallest_billboard(rods: list[int]) -> int:
    best = {0: 0}  # difference -> tallest shorter side
    for rod in rods:
        for diff, short in list(best.items()):
            bigger = diff + rod
            best[bigger] = max(best.get(bigger, 0), short)
            other = abs(diff - rod)
            best[other] = max(best.get(other, 0), short + min(diff, rod))
    return best[0]
