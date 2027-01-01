def split_into_fibonacci(num: str) -> list[int]:
    path: list[int] = []

    def backtrack(start: int) -> bool:
        if start == len(num):
            return len(path) >= 3
        for end in range(start + 1, len(num) + 1):
            if end > start + 1 and num[start] == "0":
                break
            value = int(num[start:end])
            if value >= 2**31:
                break
            if len(path) >= 2:
                need = path[-1] + path[-2]
                if value < need:
                    continue
                if value > need:
                    break
            path.append(value)
            if backtrack(end):
                return True
            path.pop()
        return False

    return path if backtrack(0) else []
