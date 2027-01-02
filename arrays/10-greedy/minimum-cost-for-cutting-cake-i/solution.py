def minimum_cost(m: int, n: int, horizontalCut: list[int], verticalCut: list[int]) -> int:
    cuts = sorted([(c, 0) for c in horizontalCut] + [(c, 1) for c in verticalCut], reverse=True)
    pieces = [1, 1]
    total = 0
    for cost, side in cuts:
        total += cost * pieces[1 - side]
        pieces[side] += 1
    return total
