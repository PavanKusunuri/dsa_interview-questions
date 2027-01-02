from collections import deque

def minimum_jumps(forbidden: list[int], a: int, b: int, x: int) -> int:
    banned = set(forbidden)
    limit = max(x, max(forbidden)) + a + b
    queue = deque([(0, False, 0)])
    seen = {(0, False)}
    while queue:
        position, back, jumps = queue.popleft()
        if position == x:
            return jumps
        moves = [(position + a, False)]
        if not back:
            moves.append((position - b, True))
        for state in moves:
            if 0 <= state[0] <= limit and state[0] not in banned and state not in seen:
                seen.add(state)
                queue.append((*state, jumps + 1))
    return -1
