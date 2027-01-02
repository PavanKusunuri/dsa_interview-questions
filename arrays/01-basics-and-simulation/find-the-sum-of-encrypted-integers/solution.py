def sum_of_encrypted_int(nums: list[int]) -> int:
    return sum(int(max(str(x)) * len(str(x))) for x in nums)
