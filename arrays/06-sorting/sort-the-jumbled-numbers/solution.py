def sort_jumbled(mapping: list[int], nums: list[int]) -> list[int]:
    return sorted(nums, key=lambda x: int("".join(str(mapping[int(d)]) for d in str(x))))
