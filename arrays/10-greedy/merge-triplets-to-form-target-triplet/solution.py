def merge_triplets(triplets: list[list[int]], target: list[int]) -> bool:
    reached = set()
    for t in triplets:
        if all(a <= b for a, b in zip(t, target)):
            reached |= {i for i in range(3) if t[i] == target[i]}
    return len(reached) == 3
