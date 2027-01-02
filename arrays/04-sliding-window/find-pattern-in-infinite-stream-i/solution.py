def find_pattern(stream, pattern):
    # LeetCode passes an InfiniteStream; the tests pass a list of bits
    if isinstance(stream, list):
        bits = iter(stream)

        def read():
            return next(bits)
    else:
        read = stream.next
    m = len(pattern)
    fail = [0] * m
    k = 0
    for i in range(1, m):
        while k and pattern[i] != pattern[k]:
            k = fail[k - 1]
        k += pattern[i] == pattern[k]
        fail[i] = k
    matched = index = 0
    while True:
        bit = read()
        while matched and bit != pattern[matched]:
            matched = fail[matched - 1]
        matched += bit == pattern[matched]
        index += 1
        if matched == m:
            return index - m
