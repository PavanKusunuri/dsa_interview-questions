def three_equal_parts(arr: list[int]) -> list[int]:
    ones = [i for i, bit in enumerate(arr) if bit]
    if not ones:
        return [0, 2]
    if len(ones) % 3:
        return [-1, -1]
    third = len(ones) // 3
    a, b, c = ones[0], ones[third], ones[2 * third]
    pattern = arr[c:]
    size = len(pattern)
    if arr[a:a + size] != pattern or arr[b:b + size] != pattern:
        return [-1, -1]
    return [a + size - 1, b + size]
