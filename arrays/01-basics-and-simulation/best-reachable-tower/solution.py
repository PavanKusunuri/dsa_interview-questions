def best_tower(towers: list[list[int]], center: list[int], radius: int) -> list[int]:
    cx, cy = center
    reachable = [(-q, x, y) for x, y, q in towers if abs(x - cx) + abs(y - cy) <= radius]
    return list(min(reachable)[1:]) if reachable else [-1, -1]
