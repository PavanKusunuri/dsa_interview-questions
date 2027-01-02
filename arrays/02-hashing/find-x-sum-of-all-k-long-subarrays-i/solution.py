from collections import Counter

def find_x_sum(nums: list[int], k: int, x: int) -> list[int]:
    result = []
    for i in range(len(nums) - k + 1):
        ranked = sorted(Counter(nums[i:i + k]).items(), key=lambda item: (item[1], item[0]), reverse=True)
        result.append(sum(value * count for value, count in ranked[:x]))
    return result
