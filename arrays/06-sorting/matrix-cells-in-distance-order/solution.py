def all_cells_dist_order(rows: int, cols: int, r_center: int, c_center: int) -> list[list[int]]:
    return sorted(([r, c] for r in range(rows) for c in range(cols)),
                  key=lambda p: abs(p[0] - r_center) + abs(p[1] - c_center))
