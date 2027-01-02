def find_k_distant_indices(nums: list[int], key: int, k: int) -> list[int]:
    result = []
    for i, x in enumerate(nums):
        if x == key:
            start = max(i - k, result[-1] + 1 if result else 0)
            result.extend(range(start, min(len(nums), i + k + 1)))
    return result
