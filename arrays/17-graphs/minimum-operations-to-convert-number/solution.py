def minimum_operations(nums: list[int], start: int, goal: int) -> int:
    seen = [False] * 1001
    seen[start] = True
    frontier, steps = [start], 0
    while frontier:
        steps += 1
        following = []
        for x in frontier:
            for v in nums:
                for value in (x + v, x - v, x ^ v):
                    if value == goal:
                        return steps
                    if 0 <= value <= 1000 and not seen[value]:
                        seen[value] = True
                        following.append(value)
        frontier = following
    return -1
