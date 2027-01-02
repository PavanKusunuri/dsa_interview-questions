def weighted_sum(parent: list[int], nums: list[int]) -> int:
    children = [[] for _ in parent]
    for i in range(1, len(parent)):
        children[parent[i]].append(i)
    depth = [1] * len(parent)
    order = [0]
    for node in order:
        for child in children[node]:
            depth[child] = depth[node] + 1
            order.append(child)
    height = max(depth)
    return sum(x * (height - d + 1) for x, d in zip(nums, depth))
