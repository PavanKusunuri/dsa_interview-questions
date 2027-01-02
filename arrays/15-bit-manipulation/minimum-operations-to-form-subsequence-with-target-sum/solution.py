def min_operations(nums: list[int], target: int) -> int:
    if sum(nums) < target:
        return -1
    count = [0] * 33
    for x in nums:
        count[x.bit_length() - 1] += 1
    operations = 0
    for bit in range(31):
        if target >> bit & 1:
            j = bit
            while not count[j]:
                j += 1
            while j > bit:
                count[j] -= 1
                j -= 1
                count[j] += 2
                operations += 1
            count[bit] -= 1
        count[bit + 1] += count[bit] // 2
    return operations
