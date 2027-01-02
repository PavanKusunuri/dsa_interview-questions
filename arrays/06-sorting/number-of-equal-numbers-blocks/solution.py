def count_blocks(nums):
    # LeetCode passes a BigArray; the tests pass a list
    if isinstance(nums, list):
        at, n = nums.__getitem__, len(nums)
    else:
        at, n = nums.at, nums.size()

    def count(low, high, first, last):
        if first == last:
            return 1
        mid = (low + high) // 2
        left, right = at(mid), at(mid + 1)
        return count(low, mid, first, left) + count(mid + 1, high, right, last) - (left == right)

    return count(0, n - 1, at(0), at(n - 1))
