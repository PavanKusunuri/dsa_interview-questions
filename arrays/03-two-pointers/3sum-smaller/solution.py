def three_sum_smaller(nums, target):
    a = sorted(nums)
    total = 0
    for i in range(len(a) - 2):
        left, right = i + 1, len(a) - 1
        while left < right:
            if a[i] + a[left] + a[right] < target:
                total += right - left
                left += 1
            else:
                right -= 1
    return total
