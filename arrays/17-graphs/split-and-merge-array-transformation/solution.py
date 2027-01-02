def min_split_merge(nums1: list[int], nums2: list[int]) -> int:
    start, goal = tuple(nums1), tuple(nums2)
    seen = {start}
    level = [start]
    moves = 0
    while goal not in seen:
        moves += 1
        following = []
        for a in level:
            for i in range(len(a)):
                for j in range(i + 1, len(a) + 1):
                    rest, block = a[:i] + a[j:], a[i:j]
                    for at in range(len(rest) + 1):
                        b = rest[:at] + block + rest[at:]
                        if b not in seen:
                            seen.add(b)
                            following.append(b)
        level = following
    return moves
