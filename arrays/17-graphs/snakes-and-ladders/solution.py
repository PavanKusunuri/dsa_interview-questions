from collections import deque

def snakes_and_ladders(board: list[list[int]]) -> int:
    n = len(board)

    def value(square):
        r, c = divmod(square - 1, n)
        return board[n - 1 - r][c if r % 2 == 0 else n - 1 - c]

    rolls = {1: 0}
    queue = deque([1])
    while queue:
        square = queue.popleft()
        if square == n * n:
            return rolls[square]
        for step in range(square + 1, min(square + 6, n * n) + 1):
            target = value(step)
            if target == -1:
                target = step
            if target not in rolls:
                rolls[target] = rolls[square] + 1
                queue.append(target)
    return -1
