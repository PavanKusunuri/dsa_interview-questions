def read_into(buf, n, read4):
    """LeetCode's read(buf, n): fill buf and return how many characters. There, read4 is a global."""
    total, buf4 = 0, [""] * 4
    while total < n:
        got = read4(buf4)
        take = min(got, n - total)
        buf[total:total + take] = buf4[:take]
        total += take
        if got < 4:
            break
    return total

def read_n_characters(content, n):
    """Used by the tests: build read4 over the file contents and return the text read."""
    position = 0

    def read4(buf4):
        nonlocal position
        chunk = content[position:position + 4]
        buf4[:len(chunk)] = chunk
        position += len(chunk)
        return len(chunk)

    buf = [""] * n
    return "".join(buf[:read_into(buf, n, read4)])
