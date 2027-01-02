def sum_zero(n: int) -> list[int]:
    half = [k for k in range(1, n // 2 + 1)]
    return half + [-k for k in half] + ([0] if n % 2 else [])
