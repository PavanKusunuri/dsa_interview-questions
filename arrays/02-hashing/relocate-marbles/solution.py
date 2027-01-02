def relocate_marbles(nums: list[int], move_from: list[int], move_to: list[int]) -> list[int]:
    spots = set(nums)
    for a, b in zip(move_from, move_to):
        spots.discard(a)
        spots.add(b)
    return sorted(spots)
