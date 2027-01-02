def even_sum_subgraphs(nums: list[int], edges: list[list[int]]) -> int:
    n = len(nums)
    adjacent = [0] * n
    for u, v in edges:
        adjacent[u] |= 1 << v
        adjacent[v] |= 1 << u
    connected = [False] * (1 << n)
    odd = [0] * (1 << n)
    count = 0
    for mask in range(1, 1 << n):
        low = (mask & -mask).bit_length() - 1
        odd[mask] = odd[mask & (mask - 1)] ^ nums[low]
        if not mask & (mask - 1):
            connected[mask] = True
        else:
            connected[mask] = any(
                mask >> i & 1 and connected[mask ^ 1 << i] and adjacent[i] & mask for i in range(n)
            )
        count += connected[mask] and not odd[mask]
    return count
