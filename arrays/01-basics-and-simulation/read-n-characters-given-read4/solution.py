def read_n_characters(file, n):
    # LeetCode supplies read4(buf4); the tests pass the file contents, so build read4 from them
    if isinstance(file, str):
        position = 0

        def read4(buf4):
            nonlocal position
            chunk = file[position:position + 4]
            buf4[:len(chunk)] = chunk
            position += len(chunk)
            return len(chunk)
    else:
        read4 = file
    result = []
    buf4 = [""] * 4
    while len(result) < n:
        got = read4(buf4)
        result += buf4[:got]
        if got < 4:
            break
    return "".join(result[:n])
