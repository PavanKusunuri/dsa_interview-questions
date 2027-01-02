def min_operations(queries: list[list[int]]) -> int:
    def digits_up_to(n):
        total, power = 0, 1
        while power <= n:
            total += n - power + 1
            power *= 4
        return total

    return sum((digits_up_to(r) - digits_up_to(l - 1) + 1) // 2 for l, r in queries)
