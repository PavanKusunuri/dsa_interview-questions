def search(reader, target):
    # LeetCode passes an ArrayReader; the tests pass a list
    if isinstance(reader, list):
        values = reader

        def get(i):
            return values[i] if i < len(values) else 2147483647
    else:
        get = reader.get
    high = 1
    while get(high) < target:
        high *= 2
    low = 0
    while low <= high:
        mid = (low + high) // 2
        value = get(mid)
        if value == target:
            return mid
        if value < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
