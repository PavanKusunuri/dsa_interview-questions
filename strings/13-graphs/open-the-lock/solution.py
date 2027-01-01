def open_lock(deadends: list[str], target: str) -> int:
    seen = set(deadends)
    if "0000" in seen:
        return -1
    level, steps = ["0000"], 0
    seen.add("0000")
    while level:
        following = []
        for state in level:
            if state == target:
                return steps
            for i in range(4):
                for turn in (1, 9):
                    nxt = state[:i] + str((int(state[i]) + turn) % 10) + state[i + 1:]
                    if nxt not in seen:
                        seen.add(nxt)
                        following.append(nxt)
        level, steps = following, steps + 1
    return -1
