def circular_game_losers(n: int, k: int) -> list[int]:
    held = set()
    at, turn = 0, 1
    while at not in held:
        held.add(at)
        at = (at + turn * k) % n
        turn += 1
    return [i + 1 for i in range(n) if i not in held]
