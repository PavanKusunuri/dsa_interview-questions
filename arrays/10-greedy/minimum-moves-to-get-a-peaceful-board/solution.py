def min_moves(rooks):
    return sum(abs(x - i) for axis in (0, 1) for i, x in enumerate(sorted(r[axis] for r in rooks)))
