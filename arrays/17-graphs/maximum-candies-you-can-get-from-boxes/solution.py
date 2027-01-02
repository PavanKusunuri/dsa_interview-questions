def max_candies(status: list[int], candies: list[int], keys: list[list[int]], contained_boxes: list[list[int]], initial_boxes: list[int]) -> int:
    owned, opened, done = set(initial_boxes), list(status), set()
    queue = [b for b in initial_boxes if opened[b]]
    total = 0
    for box in queue:
        if box in done:
            continue
        done.add(box)
        total += candies[box]
        for key in keys[box]:
            opened[key] = 1
            if key in owned:
                queue.append(key)
        for inner in contained_boxes[box]:
            owned.add(inner)
            if opened[inner]:
                queue.append(inner)
    return total
