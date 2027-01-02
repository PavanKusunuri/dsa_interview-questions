from heapq import heappop, heappush

def find_shortest_way(maze: list[list[int]], ball: list[int], hole: list[int]) -> str:
    rows, cols = len(maze), len(maze[0])
    target = tuple(hole)
    heap = [(0, "", ball[0], ball[1])]
    done = set()
    while heap:
        distance, path, r, c = heappop(heap)
        if (r, c) == target:
            return path
        if (r, c) in done:
            continue
        done.add((r, c))
        for letter, dr, dc in (("d", 1, 0), ("l", 0, -1), ("r", 0, 1), ("u", -1, 0)):
            x, y, steps = r, c, 0
            while (x, y) != target and 0 <= x + dr < rows and 0 <= y + dc < cols and not maze[x + dr][y + dc]:
                x, y, steps = x + dr, y + dc, steps + 1
            if steps and (x, y) not in done:
                heappush(heap, (distance + steps, path + letter, x, y))
    return "impossible"
