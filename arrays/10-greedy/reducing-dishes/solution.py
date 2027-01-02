def max_satisfaction(satisfaction: list[int]) -> int:
    running = total = 0
    for x in sorted(satisfaction, reverse=True):
        if running + x <= 0:
            break
        running += x
        total += running
    return total
