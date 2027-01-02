def max_number(nums1: list[int], nums2: list[int], k: int) -> list[int]:
    def pick(nums, size):
        stack, drop = [], len(nums) - size
        for d in nums:
            while drop and stack and stack[-1] < d:
                stack.pop()
                drop -= 1
            stack.append(d)
        return stack[:size]

    def merge(a, b):
        return [max(a, b).pop(0) for _ in range(len(a) + len(b))]

    sizes = range(max(0, k - len(nums2)), min(k, len(nums1)) + 1)
    return max(merge(pick(nums1, i), pick(nums2, k - i)) for i in sizes)
