def is_escape_possible(blocked: list[list[int]], source: list[int], target: list[int]) -> bool:
    walls = set(map(tuple, blocked))
    limit = len(walls) * (len(walls) - 1) // 2

    def open_from(start, goal):
        seen, stack = {start}, [start]
        while stack and len(seen) <= limit:
            r, c = stack.pop()
            for cell in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if cell == goal:
                    return True
                if 0 <= cell[0] < 10**6 and 0 <= cell[1] < 10**6 and cell not in walls and cell not in seen:
                    seen.add(cell)
                    stack.append(cell)
        return len(seen) > limit

    a, b = tuple(source), tuple(target)
    return open_from(a, b) and open_from(b, a)
