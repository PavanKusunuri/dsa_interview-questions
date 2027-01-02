def button_with_longest_time(events: list[list[int]]) -> int:
    best, previous = (0, 0), 0
    for button, time in events:
        best = max(best, (time - previous, -button))
        previous = time
    return -best[1]
