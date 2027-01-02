from collections import defaultdict

def longest_special_path(edges: list[list[int]], nums: list[int]) -> list[int]:
    adjacent = [[] for _ in nums]
    for u, v, w in edges:
        adjacent[u].append((v, w))
        adjacent[v].append((u, w))
    best = [0, 1]
    distance = []
    seen = defaultdict(list)
    stack = [(0, -1, 0, 0, 0, False)]
    while stack:
        node, parent, total, top, second, leaving = stack.pop()
        value = nums[node]
        if leaving:
            distance.pop()
            seen[value].pop()
            continue
        depth = len(distance)
        places = seen[value]
        if places:
            bound = places[-1] + 1
            if bound > top:
                top, second = bound, top
            elif bound > second:
                second = bound
            if len(places) > 1:
                top = max(top, places[-2] + 1)
                second = max(second, places[-2] + 1)
        distance.append(total)
        places.append(depth)
        start = second
        length, count = total - distance[start], depth - start + 1
        if length > best[0] or (length == best[0] and count < best[1]):
            best = [length, count]
        stack.append((node, parent, total, top, second, True))
        for child, w in adjacent[node]:
            if child != parent:
                stack.append((child, node, total + w, top, second, False))
    return best
