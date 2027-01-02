def number_of_components(properties: list[list[int]], k: int) -> int:
    sets = [set(row) for row in properties]
    unseen = set(range(len(sets)))
    components = 0
    while unseen:
        stack = [unseen.pop()]
        components += 1
        while stack:
            i = stack.pop()
            near = [j for j in unseen if len(sets[i] & sets[j]) >= k]
            unseen.difference_update(near)
            stack += near
    return components
