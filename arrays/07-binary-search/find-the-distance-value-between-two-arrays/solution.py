from bisect import bisect_left

def find_the_distance_value(arr1: list[int], arr2: list[int], d: int) -> int:
    s = sorted(arr2)

    def far(x):
        i = bisect_left(s, x - d)
        return i == len(s) or s[i] > x + d

    return sum(map(far, arr1))
