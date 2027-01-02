def num_of_unplaced_fruits(fruits: list[int], baskets: list[int]) -> int:
    size = 1
    while size < len(baskets):
        size *= 2
    tree = [0] * (2 * size)
    tree[size:size + len(baskets)] = baskets
    for i in range(size - 1, 0, -1):
        tree[i] = max(tree[2 * i], tree[2 * i + 1])
    unplaced = 0
    for fruit in fruits:
        if tree[1] < fruit:
            unplaced += 1
            continue
        i = 1
        while i < size:
            i *= 2
            if tree[i] < fruit:
                i += 1
        tree[i] = 0
        while i > 1:
            i //= 2
            tree[i] = max(tree[2 * i], tree[2 * i + 1])
    return unplaced
