def robot_sim(commands: list[int], obstacles: list[list[int]]) -> int:
    blocked = set(map(tuple, obstacles))
    x = y = best = 0
    dx, dy = 0, 1
    for command in commands:
        if command == -2:
            dx, dy = -dy, dx
        elif command == -1:
            dx, dy = dy, -dx
        else:
            for _ in range(command):
                if (x + dx, y + dy) in blocked:
                    break
                x, y = x + dx, y + dy
                best = max(best, x * x + y * y)
    return best
