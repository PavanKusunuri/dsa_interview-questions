def result_array(nums: list[int], k: int) -> list[int]:
    result = [0] * k
    ending = [0] * k
    for x in nums:
        grown = [0] * k
        grown[x % k] = 1
        for r, count in enumerate(ending):
            grown[r * x % k] += count
        ending = grown
        for r, count in enumerate(ending):
            result[r] += count
    return result
