def divide_players(skill: list[int]) -> int:
    s = sorted(skill)
    total = 0
    for i in range(len(s) // 2):
        if s[i] + s[-1 - i] != s[0] + s[-1]:
            return -1
        total += s[i] * s[-1 - i]
    return total
