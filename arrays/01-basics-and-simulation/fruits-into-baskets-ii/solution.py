def num_of_unplaced_fruits(fruits: list[int], baskets: list[int]) -> int:
    free = baskets[:]
    unplaced = 0
    for fruit in fruits:
        i = next((i for i, size in enumerate(free) if size >= fruit), None)
        if i is None:
            unplaced += 1
        else:
            free[i] = 0
    return unplaced
