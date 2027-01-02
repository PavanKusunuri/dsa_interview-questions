def brightest_position(lights):
    events = []
    for position, reach in lights:
        events.append((position - reach, 1))
        events.append((position + reach + 1, -1))
    best = current = answer = 0
    for x, change in sorted(events):
        current += change
        if current > best:
            best, answer = current, x
    return answer
