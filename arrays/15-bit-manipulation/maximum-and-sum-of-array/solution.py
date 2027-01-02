from functools import lru_cache

def maximum_a_n_d_sum(nums: list[int], num_slots: int) -> int:
    @lru_cache(None)
    def best(i, state):
        if i == len(nums):
            return 0
        top, place = 0, 1
        for slot in range(1, num_slots + 1):
            if state // place % 3:
                top = max(top, (nums[i] & slot) + best(i + 1, state - place))
            place *= 3
        return top

    return best(0, 3**num_slots - 1)
