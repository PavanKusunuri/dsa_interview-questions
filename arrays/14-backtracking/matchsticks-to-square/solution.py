def makesquare(matchsticks: list[int]) -> bool:
    side, rest = divmod(sum(matchsticks), 4)
    sticks = sorted(matchsticks, reverse=True)
    if rest or sticks[0] > side:
        return False
    sides = [0] * 4

    def place(i):
        if i == len(sticks):
            return True
        tried = set()
        for k in range(4):
            if sides[k] + sticks[i] <= side and sides[k] not in tried:
                tried.add(sides[k])
                sides[k] += sticks[i]
                if place(i + 1):
                    return True
                sides[k] -= sticks[i]
        return False

    return place(0)
