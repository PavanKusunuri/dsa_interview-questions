def longest_special_path(edges: list[list[int]], nums: list[int]) -> list[int]:
    adjacent = [[] for _ in nums]
    for u, v, w in edges:
        adjacent[u].append((v, w))
        adjacent[v].append((u, w))
    best = [0, 1]
    distance = []
    last = {}
    stack = [(0, -1, 0, 0, False, None)]
    while stack:
        node, parent, total, top, leaving, previous = stack.pop()
        value = nums[node]
        if leaving:
            distance.pop()
            if previous is None:
                del last[value]
            else:
                last[value] = previous
            continue
        previous = last.get(value)
        depth = len(distance)
        if previous is not None:
            top = max(top, previous + 1)
        distance.append(total)
        last[value] = depth
        length, count = total - distance[top], depth - top + 1
        if length > best[0] or (length == best[0] and count < best[1]):
            best = [length, count]
        stack.append((node, parent, total, top, True, previous))
        for child, w in adjacent[node]:
            if child != parent:
                stack.append((child, node, total + w, top, False, None))
    return best
