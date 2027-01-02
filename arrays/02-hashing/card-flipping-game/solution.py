def flipgame(fronts: list[int], backs: list[int]) -> int:
    stuck = {a for a, b in zip(fronts, backs) if a == b}
    return min((x for x in fronts + backs if x not in stuck), default=0)
