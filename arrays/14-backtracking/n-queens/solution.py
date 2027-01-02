def solve_n_queens(n: int) -> list[list[str]]:
    result, cols = [], []
    used, down, up = set(), set(), set()

    def place(r):
        if r == n:
            result.append(["." * c + "Q" + "." * (n - c - 1) for c in cols])
            return
        for c in range(n):
            if c in used or r - c in down or r + c in up:
                continue
            used.add(c), down.add(r - c), up.add(r + c), cols.append(c)
            place(r + 1)
            used.remove(c), down.remove(r - c), up.remove(r + c), cols.pop()

    place(0)
    return result
