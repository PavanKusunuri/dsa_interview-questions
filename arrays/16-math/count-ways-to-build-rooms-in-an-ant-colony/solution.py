def ways_to_build_rooms(prev_room: list[int]) -> int:
    MOD = 10**9 + 7
    n = len(prev_room)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[prev_room[i]].append(i)
    order = [0]
    for node in order:
        order.extend(children[node])
    size = [1] * n
    for node in reversed(order[1:]):
        size[prev_room[node]] += size[node]
    top = bottom = 1
    for i, s in enumerate(size, 1):
        top = top * i % MOD
        bottom = bottom * s % MOD
    return top * pow(bottom, -1, MOD) % MOD
