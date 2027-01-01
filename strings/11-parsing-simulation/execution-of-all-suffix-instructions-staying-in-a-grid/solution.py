def execute_instructions(n: int, start_pos: list[int], s: str) -> list[int]:
    steps = {"L": (0, -1), "R": (0, 1), "U": (-1, 0), "D": (1, 0)}
    result = []
    for i in range(len(s)):
        r, c = start_pos
        done = 0
        for move in s[i:]:
            dr, dc = steps[move]
            r, c = r + dr, c + dc
            if not (0 <= r < n and 0 <= c < n):
                break
            done += 1
        result.append(done)
    return result
