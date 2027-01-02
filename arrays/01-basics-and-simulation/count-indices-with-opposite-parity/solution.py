def count_opposite_parity(nums: list[int]) -> list[int]:
    seen = [0, 0]
    result = []
    for x in reversed(nums):
        result.append(seen[1 - x % 2])
        seen[x % 2] += 1
    return result[::-1]
