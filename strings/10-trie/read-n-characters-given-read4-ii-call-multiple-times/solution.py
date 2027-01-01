class FileReader:
    def __init__(self, content: str):
        self._content, self._offset = content, 0
        self._buffer, self._position = "", 0

    def _read4(self) -> str:
        chunk = self._content[self._offset:self._offset + 4]
        self._offset += len(chunk)
        return chunk

    def read(self, n: int) -> str:
        result = []
        while len(result) < n:
            if self._position == len(self._buffer):
                self._buffer, self._position = self._read4(), 0
                if not self._buffer:
                    break
            result.append(self._buffer[self._position])
            self._position += 1
        return "".join(result)
