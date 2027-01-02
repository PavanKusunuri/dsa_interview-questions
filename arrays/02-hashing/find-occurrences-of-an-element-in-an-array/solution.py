def occurrences_of_element(nums: list[int], queries: list[int], x: int) -> list[int]:
    spots = [i for i, v in enumerate(nums) if v == x]
    return [spots[q - 1] if q <= len(spots) else -1 for q in queries]
