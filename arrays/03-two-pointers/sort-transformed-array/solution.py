def sort_transformed_array(nums, a, b, c):
    values = [a * x * x + b * x + c for x in nums]
    left, right = 0, len(values) - 1
    result = []
    while left <= right:
        take_left = values[left] >= values[right] if a >= 0 else values[left] <= values[right]
        if take_left:
            result.append(values[left])
            left += 1
        else:
            result.append(values[right])
            right -= 1
    return result[::-1] if a >= 0 else result
