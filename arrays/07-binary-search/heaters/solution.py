from bisect import bisect_left

def find_radius(houses: list[int], heaters: list[int]) -> int:
    heaters = sorted(heaters)
    radius = 0
    for house in houses:
        i = bisect_left(heaters, house)
        radius = max(radius, min(abs(house - h) for h in heaters[max(i - 1, 0):i + 1]))
    return radius
