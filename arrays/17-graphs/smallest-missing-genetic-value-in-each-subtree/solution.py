def smallest_missing_value_subtree(parents: list[int], nums: list[int]) -> list[int]:
    n = len(parents)
    result = [1] * n
    if 1 not in nums:
        return result
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[parents[i]].append(i)
    present, visited = set(), [False] * n
    missing, node = 1, nums.index(1)
    while node != -1:
        stack = [node]
        while stack:
            v = stack.pop()
            if not visited[v]:
                visited[v] = True
                present.add(nums[v])
                stack.extend(children[v])
        while missing in present:
            missing += 1
        result[node] = missing
        node = parents[node]
    return result
