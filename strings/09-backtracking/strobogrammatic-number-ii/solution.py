def find_strobogrammatic(n: int) -> list[str]:
    def build(length: int) -> list[str]:
        if length == 0:
            return [""]
        if length == 1:
            return ["0", "1", "8"]
        pairs = [("1", "1"), ("6", "9"), ("8", "8"), ("9", "6")]
        if length != n:
            pairs.append(("0", "0"))
        return [a + middle + b for middle in build(length - 2) for a, b in pairs]

    return build(n)
