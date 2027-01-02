def survived_robots_healths(positions: list[int], healths: list[int], directions: str) -> list[int]:
    health = healths[:]
    stack = []
    for i in sorted(range(len(positions)), key=positions.__getitem__):
        if directions[i] == "R":
            stack.append(i)
            continue
        while stack and health[i]:
            top = stack[-1]
            if health[top] < health[i]:
                health[top] = 0
                health[i] -= 1
                stack.pop()
            elif health[top] > health[i]:
                health[top] -= 1
                health[i] = 0
            else:
                health[top] = health[i] = 0
                stack.pop()
    return [h for h in health if h]
