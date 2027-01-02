def count_ratio_subarrays(nums: list[int], a: int, b: int) -> int:
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + (-a if x % 2 else b))
    rank = {v: i for i, v in enumerate(sorted(set(prefix), reverse=True), 1)}
    tree = [0] * (len(rank) + 1)
    total = 0
    for value in prefix:
        i = rank[value]
        while i:
            total += tree[i]
            i &= i - 1
        i = rank[value]
        while i < len(tree):
            tree[i] += 1
            i += i & -i
    return total
