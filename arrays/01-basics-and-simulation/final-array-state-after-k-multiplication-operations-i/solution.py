def get_final_state(nums: list[int], k: int, multiplier: int) -> list[int]:
    result = nums[:]
    for _ in range(k):
        result[result.index(min(result))] *= multiplier
    return result
