def min_partition_cost(s: str, enc_cost: int, flat_cost: int) -> int:
    ones = [0]
    for c in s:
        ones.append(ones[-1] + (c == "1"))

    def solve(low: int, high: int) -> int:
        length, x = high - low, ones[high] - ones[low]
        best = length * x * enc_cost if x else flat_cost
        if length % 2 == 0:
            mid = (low + high) // 2
            best = min(best, solve(low, mid) + solve(mid, high))
        return best

    return solve(0, len(s))
