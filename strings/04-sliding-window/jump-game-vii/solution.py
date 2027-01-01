def can_reach(s: str, min_jump: int, max_jump: int) -> bool:
    n = len(s)
    reach = [True] + [False] * (n - 1)
    window = 0
    for i in range(1, n):
        if i >= min_jump:
            window += reach[i - min_jump]
        if i > max_jump:
            window -= reach[i - max_jump - 1]
        reach[i] = s[i] == "0" and window > 0
    return reach[-1]
