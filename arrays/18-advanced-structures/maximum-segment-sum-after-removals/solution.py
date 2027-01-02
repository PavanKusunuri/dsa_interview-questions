def maximum_segment_sum(nums: list[int], remove_queries: list[int]) -> list[int]:
    n = len(nums)
    parent, total = list(range(n)), [0] * n
    alive = [False] * n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    result, best = [0] * n, 0
    for q in range(n - 1, -1, -1):
        result[q] = best
        i = remove_queries[q]
        alive[i] = True
        total[i] = nums[i]
        for j in (i - 1, i + 1):
            if 0 <= j < n and alive[j]:
                root = find(j)
                parent[root] = i
                total[i] += total[root]
        best = max(best, total[i])
    return result
