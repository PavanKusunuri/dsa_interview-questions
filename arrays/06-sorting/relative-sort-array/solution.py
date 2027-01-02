def relative_sort_array(arr1: list[int], arr2: list[int]) -> list[int]:
    rank = {v: i for i, v in enumerate(arr2)}
    return sorted(arr1, key=lambda x: (rank.get(x, len(arr2)), x))
