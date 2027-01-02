def get_index(reader):
    # LeetCode passes an ArrayReader; the tests pass a list
    if isinstance(reader, list):
        values = reader
        n = len(values)

        def compare(left, right, x, y):
            a, b = sum(values[left:right + 1]), sum(values[x:y + 1])
            return (a > b) - (a < b)
    else:
        n = reader.length()
        compare = reader.compareSub
    low, high = 0, n - 1
    while low < high:
        third = (high - low + 2) // 3
        result = compare(low, low + third - 1, low + third, low + 2 * third - 1)
        if result > 0:
            high = low + third - 1
        elif result < 0:
            low, high = low + third, low + 2 * third - 1
        else:
            low += 2 * third
    return low
