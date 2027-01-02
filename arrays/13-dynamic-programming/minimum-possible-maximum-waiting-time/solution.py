from math import inf

def min_max_waiting_time(demand: list[int], fuel: list[int]) -> int:
    states = {(0, 0, 0): 0}
    total = 0
    for d in demand:
        following = {}
        for (used, first, second), worst in states.items():
            busy = (first, second)
            spent = (used, total - used)
            for side in (0, 1):
                if fuel[side] - spent[side] < d:
                    continue
                wait = busy[side]
                after = [max(0, busy[1 - side] - wait)] * 2
                after[side] = d
                key = (used + (0 if side else d), *after)
                value = max(worst, wait)
                if value < following.get(key, inf):
                    following[key] = value
        if not following:
            break
        states = following
        total += d
    return min(states.values()) if total else -1
