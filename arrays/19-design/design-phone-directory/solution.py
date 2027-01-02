class PhoneDirectory:
    def __init__(self, max_numbers):
        self.stack = list(range(max_numbers - 1, -1, -1))
        self.free = set(self.stack)

    def get(self) -> int:
        if not self.stack:
            return -1
        number = self.stack.pop()
        self.free.remove(number)
        return number

    def check(self, number: int) -> bool:
        return number in self.free

    def release(self, number: int) -> None:
        if number not in self.free:
            self.free.add(number)
            self.stack.append(number)
