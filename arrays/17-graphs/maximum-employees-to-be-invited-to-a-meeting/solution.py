def maximum_invitations(favorite: list[int]) -> int:
    n = len(favorite)
    indegree = [0] * n
    for f in favorite:
        indegree[f] += 1
    depth = [1] * n
    queue = [i for i in range(n) if not indegree[i]]
    for i in queue:
        f = favorite[i]
        depth[f] = max(depth[f], depth[i] + 1)
        indegree[f] -= 1
        if not indegree[f]:
            queue.append(f)
    largest = pairs = 0
    for i in range(n):
        if not indegree[i]:
            continue
        length, j = 0, i
        while indegree[j]:
            indegree[j] = 0
            length += 1
            j = favorite[j]
        if length == 2:
            pairs += depth[i] + depth[favorite[i]]
        else:
            largest = max(largest, length)
    return max(largest, pairs)
