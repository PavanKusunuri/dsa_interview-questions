def split_string(s: str) -> bool:
    def check(start: int, previous: int) -> bool:
        if start == len(s):
            return True
        return any(int(s[start:end]) == previous - 1 and check(end, previous - 1)
                   for end in range(start + 1, len(s) + 1))

    return any(check(i, int(s[:i])) for i in range(1, len(s)))
