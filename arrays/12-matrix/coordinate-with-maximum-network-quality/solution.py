def best_coordinate(towers: list[list[int]], radius: int) -> list[int]:
    best, answer = 0, [0, 0]
    for x in range(51):
        for y in range(51):
            quality = 0
            for tx, ty, q in towers:
                square = (x - tx) ** 2 + (y - ty) ** 2
                if square <= radius * radius:
                    quality += int(q / (1 + square ** 0.5))
            if quality > best:
                best, answer = quality, [x, y]
    return answer
