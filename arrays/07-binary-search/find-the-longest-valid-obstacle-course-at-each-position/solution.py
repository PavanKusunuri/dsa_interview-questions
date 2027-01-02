from bisect import bisect_right

def longest_obstacle_course_at_each_position(obstacles: list[int]) -> list[int]:
    tails, result = [], []
    for x in obstacles:
        i = bisect_right(tails, x)
        tails[i:i + 1] = [x]
        result.append(i + 1)
    return result
