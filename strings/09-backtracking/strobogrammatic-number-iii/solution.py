def strobogrammatic_in_range(low: str, high: str) -> int:
    def build(length: int, total: int) -> list[str]:
        if length == 0:
            return [""]
        if length == 1:
            return ["0", "1", "8"]
        pairs = [("1", "1"), ("6", "9"), ("8", "8"), ("9", "6")]
        if length != total:
            pairs.append(("0", "0"))
        return [a + middle + b for middle in build(length - 2, total) for a, b in pairs]

    def within(x: str) -> bool:
        return (len(x), x) >= (len(low), low) and (len(x), x) <= (len(high), high)

    return sum(within(x) for length in range(len(low), len(high) + 1) for x in build(length, length))
