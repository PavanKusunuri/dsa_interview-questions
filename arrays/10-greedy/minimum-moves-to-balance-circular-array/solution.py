def min_moves(balance: list[int]) -> int:
    if sum(balance) < 0:
        return -1
    n = len(balance)
    low = min(range(n), key=balance.__getitem__)
    need = max(0, -balance[low])
    moves = distance = 0
    while need:
        distance += 1
        a, b = (low - distance) % n, (low + distance) % n
        available = balance[a] + (balance[b] if b != a else 0)
        take = min(need, available)
        need -= take
        moves += take * distance
    return moves
