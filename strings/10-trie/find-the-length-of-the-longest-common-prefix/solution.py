def longest_common_prefix_length(arr1: list[int], arr2: list[int]) -> int:
    prefixes = {str(x)[:i] for x in arr1 for i in range(1, len(str(x)) + 1)}
    best = 0
    for y in arr2:
        s = str(y)
        for i in range(len(s), best, -1):
            if s[:i] in prefixes:
                best = i
                break
    return best
