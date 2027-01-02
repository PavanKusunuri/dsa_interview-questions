class Reader:
    """LeetCode's read(buf, n), called repeatedly. There, read4 is a global the judge defines."""

    def __init__(self, read4):
        self._read4 = read4
        self._buffer, self._position, self._size = [""] * 4, 0, 0

    def read(self, buf: list[str], n: int) -> int:
        total = 0
        while total < n:
            if self._position == self._size:
                self._size, self._position = self._read4(self._buffer), 0
                if not self._size:
                    break
            buf[total] = self._buffer[self._position]
            total += 1
            self._position += 1
        return total

class FileReader:
    """Used by the tests: build read4 over a string and return the text read."""

    def __init__(self, content: str):
        offset = 0

        def read4(buf4):
            nonlocal offset
            chunk = content[offset:offset + 4]
            buf4[:len(chunk)] = chunk
            offset += len(chunk)
            return len(chunk)

        self._reader = Reader(read4)

    def read(self, n: int) -> str:
        buf = [""] * n
        return "".join(buf[:self._reader.read(buf, n)])
