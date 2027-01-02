from bisect import bisect_left

def max_depth_bst(order):
    keys, depth = [], {}
    for x in order:
        i = bisect_left(keys, x)
        before = depth[keys[i - 1]] if i else 0
        after = depth[keys[i]] if i < len(keys) else 0
        depth[x] = 1 + max(before, after)
        keys.insert(i, x)
    return max(depth.values())
