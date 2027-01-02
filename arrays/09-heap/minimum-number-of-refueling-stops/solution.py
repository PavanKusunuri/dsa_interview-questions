from heapq import heappush, heappop

def min_refuel_stops(target: int, start_fuel: int, stations: list[list[int]]) -> int:
    reach, stops, i, passed = start_fuel, 0, 0, []
    while reach < target:
        while i < len(stations) and stations[i][0] <= reach:
            heappush(passed, -stations[i][1])
            i += 1
        if not passed:
            return -1
        reach -= heappop(passed)
        stops += 1
    return stops
