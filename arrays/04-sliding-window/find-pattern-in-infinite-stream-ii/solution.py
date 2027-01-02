def find_pattern(stream, pattern):
    # LeetCode passes an InfiniteStream; the tests pass a list of bits
    read = iter(stream).__next__ if isinstance(stream, list) else stream.next
    m = len(pattern)
    fail = [0] * m
    k = 0
    for i in range(1, m):
        while k and pattern[i] != pattern[k]:
            k = fail[k - 1]
        k += pattern[i] == pattern[k]
        fail[i] = k
    matched = index = 0
    while matched < m:
        bit = read()
        while matched and bit != pattern[matched]:
            matched = fail[matched - 1]
        matched += bit == pattern[matched]
        index += 1
    return index - m
