def find_in_mountain_array(mountain_arr: list[int], target: int) -> int:
    # LeetCode passes (target, mountain_arr) with get() and length(); the tests pass a list
    if isinstance(mountain_arr, list):
        get, n = mountain_arr.__getitem__, len(mountain_arr)
    else:
        get, n = mountain_arr.get, mountain_arr.length()
    low, high = 0, n - 1
    while low < high:
        mid = (low + high) // 2
        if get(mid) < get(mid + 1):
            low = mid + 1
        else:
            high = mid
    peak = low

    def search(low, high, sign):
        while low <= high:
            mid = (low + high) // 2
            value = get(mid)
            if value == target:
                return mid
            if (value < target) == (sign > 0):
                low = mid + 1
            else:
                high = mid - 1
        return -1

    found = search(0, peak, 1)
    return found if found >= 0 else search(peak + 1, n - 1, -1)
