def construct2_d_array(original: list[int], m: int, n: int) -> list[list[int]]:
    if len(original) != m * n:
        return []
    return [original[i:i + n] for i in range(0, m * n, n)]
