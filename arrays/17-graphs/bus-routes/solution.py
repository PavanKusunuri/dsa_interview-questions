from collections import defaultdict

def num_buses_to_destination(routes: list[list[int]], source: int, target: int) -> int:
    if source == target:
        return 0
    at = defaultdict(list)
    for i, route in enumerate(routes):
        for stop in route:
            at[stop].append(i)
    taken, seen = set(), {source}
    frontier, buses = [source], 0
    while frontier:
        buses += 1
        following = []
        for stop in frontier:
            for i in at[stop]:
                if i in taken:
                    continue
                taken.add(i)
                for nxt in routes[i]:
                    if nxt == target:
                        return buses
                    if nxt not in seen:
                        seen.add(nxt)
                        following.append(nxt)
        frontier = following
    return -1
