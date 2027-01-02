def check_array(nums: list[int], k: int) -> bool:
    ends = [0] * (len(nums) + 1)
    active = 0
    for i, x in enumerate(nums):
        active -= ends[i]
        need = x - active
        if need < 0 or (need and i + k > len(nums)):
            return False
        if need:
            active += need
            ends[i + k] += need
    return True
