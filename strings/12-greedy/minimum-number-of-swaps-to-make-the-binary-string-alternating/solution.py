def min_swaps_alternating(s: str) -> int:
    ones = s.count("1")
    zeros = len(s) - ones
    if abs(ones - zeros) > 1:
        return -1

    def cost(first: str) -> int:
        return sum((c == first) != (i % 2 == 0) for i, c in enumerate(s)) // 2

    if ones == zeros:
        return min(cost("0"), cost("1"))
    return cost("1" if ones > zeros else "0")
