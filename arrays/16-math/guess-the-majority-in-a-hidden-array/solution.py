def guess_majority(reader):
    # LeetCode passes an ArrayReader; the tests pass a list
    if isinstance(reader, list):
        values = reader
        n = len(values)

        def query(a, b, c, d):
            ones = values[a] + values[b] + values[c] + values[d]
            return 4 if ones in (0, 4) else 2 if ones in (1, 3) else 0
    else:
        n = reader.length()
        query = reader.query
    base = query(0, 1, 2, 3)
    same, different = 1, []
    for i in range(4, n):
        if query(0, 1, 2, i) == base:
            same += 1
        else:
            different.append(i)
    reference = query(0, 1, 2, 4)
    for i, swapped in ((0, (1, 2, 3, 4)), (1, (0, 2, 3, 4)), (2, (0, 1, 3, 4))):
        if query(*swapped) == reference:
            same += 1
        else:
            different.append(i)
    if same == len(different):
        return -1
    return 3 if same > len(different) else different[0]
