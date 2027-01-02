def k_weakest_rows(mat: list[list[int]], k: int) -> list[int]:
    return sorted(range(len(mat)), key=lambda i: sum(mat[i]))[:k]
