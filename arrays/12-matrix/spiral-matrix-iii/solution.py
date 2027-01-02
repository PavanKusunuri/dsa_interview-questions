def spiral_matrix_i_i_i(rows: int, cols: int, r_start: int, c_start: int) -> list[list[int]]:
    result = [[r_start, c_start]]
    r, c, dr, dc, side = r_start, c_start, 0, 1, 0
    while len(result) < rows * cols:
        if dr == 0:
            side += 1
        for _ in range(side):
            r, c = r + dr, c + dc
            if 0 <= r < rows and 0 <= c < cols:
                result.append([r, c])
        dr, dc = dc, -dr
    return result
