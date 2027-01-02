import re

class StringIterator:
    def __init__(self, compressed_string: str):
        self.blocks = re.findall(r"(\D)(\d+)", compressed_string)[::-1]
        self.letter, self.left = " ", 0

    def next(self) -> str:
        if not self.has_next():
            return " "
        if not self.left:
            self.letter, count = self.blocks.pop()
            self.left = int(count)
        self.left -= 1
        return self.letter

    def has_next(self) -> bool:
        return self.left > 0 or bool(self.blocks)
