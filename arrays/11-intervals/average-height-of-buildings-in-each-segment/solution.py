from collections import defaultdict

def average_height_of_buildings(buildings):
    events = defaultdict(lambda: [0, 0])
    for start, end, height in buildings:
        events[start][0] += height
        events[start][1] += 1
        events[end][0] -= height
        events[end][1] -= 1
    result = []
    total = count = previous = 0
    for x in sorted(events):
        if count:
            average = total // count
            if result and result[-1][1] == previous and result[-1][2] == average:
                result[-1][1] = x
            else:
                result.append([previous, x, average])
        total += events[x][0]
        count += events[x][1]
        previous = x
    return result
