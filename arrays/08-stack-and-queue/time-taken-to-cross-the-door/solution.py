from collections import deque

def time_taken(arrival, state):
    queues = (deque(), deque())
    result = [0] * len(arrival)
    i = time = 0
    direction = 1
    while i < len(arrival) or queues[0] or queues[1]:
        if not queues[0] and not queues[1] and arrival[i] > time:
            time = arrival[i]
            direction = 1
        while i < len(arrival) and arrival[i] <= time:
            queues[state[i]].append(i)
            i += 1
        if not queues[direction]:
            direction = 1 - direction
        result[queues[direction].popleft()] = time
        time += 1
    return result
