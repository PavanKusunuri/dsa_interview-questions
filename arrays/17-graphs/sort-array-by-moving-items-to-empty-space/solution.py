def sort_array(nums):
    n = len(nums)

    def moves(target):
        seen = [False] * n
        total = 0
        for i in range(n):
            length, has_gap, j = 0, False, i
            while not seen[j]:
                seen[j] = True
                has_gap |= nums[j] == 0
                j = target(nums[j])
                length += 1
            if length > 1:
                total += length - 1 if has_gap else length + 1
        return total

    return min(moves(lambda v: v), moves(lambda v: v - 1 if v else n - 1))
