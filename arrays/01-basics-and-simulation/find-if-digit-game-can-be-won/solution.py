def can_alice_win(nums: list[int]) -> bool:
    return sum(x if x < 10 else -x for x in nums) != 0
