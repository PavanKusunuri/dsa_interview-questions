from math import lcm

def subarray_l_c_m(nums: list[int], k: int) -> int:
    total = 0
    for i in range(len(nums)):
        multiple = 1
        for x in nums[i:]:
            multiple = lcm(multiple, x)
            if k % multiple:
                break
            total += multiple == k
    return total
