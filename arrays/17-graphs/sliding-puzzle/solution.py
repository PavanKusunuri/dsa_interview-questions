from collections import deque

def sliding_puzzle(board: list[list[int]]) -> int:
    start = "".join(str(v) for row in board for v in row)
    swaps = [(1, 3), (0, 2, 4), (1, 5), (0, 4), (1, 3, 5), (2, 4)]
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        state, moves = queue.popleft()
        if state == "123450":
            return moves
        z = state.index("0")
        for j in swaps[z]:
            cells = list(state)
            cells[z], cells[j] = cells[j], cells[z]
            following = "".join(cells)
            if following not in seen:
                seen.add(following)
                queue.append((following, moves + 1))
    return -1
