def find_length_of_shortest_subarray(arr: list[int]) -> int:
    n = len(arr)
    right = n - 1
    while right and arr[right - 1] <= arr[right]:
        right -= 1
    best, left = right, 0
    while left < right and (not left or arr[left - 1] <= arr[left]):
        while right < n and arr[right] < arr[left]:
            right += 1
        best = min(best, right - left - 1)
        left += 1
    return best
