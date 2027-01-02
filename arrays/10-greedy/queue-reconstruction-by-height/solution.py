def reconstruct_queue(people: list[list[int]]) -> list[list[int]]:
    queue = []
    for h, k in sorted(people, key=lambda p: (-p[0], p[1])):
        queue.insert(k, [h, k])
    return queue
