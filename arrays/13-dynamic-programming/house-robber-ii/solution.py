def rob(nums: list[int]) -> int:
    def line(houses):
        two_back = one_back = 0
        for x in houses:
            two_back, one_back = one_back, max(one_back, two_back + x)
        return one_back

    return nums[0] if len(nums) == 1 else max(line(nums[1:]), line(nums[:-1]))
