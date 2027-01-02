def second_greater_element(nums: list[int]) -> list[int]:
    result = [-1] * len(nums)
    waiting, once = [], []
    for i, x in enumerate(nums):
        while once and nums[once[-1]] < x:
            result[once.pop()] = x
        moved = []
        while waiting and nums[waiting[-1]] < x:
            moved.append(waiting.pop())
        once.extend(reversed(moved))
        waiting.append(i)
    return result
