def final_position_of_snake(n: int, commands: list[str]) -> int:
    step = {"UP": -n, "DOWN": n, "LEFT": -1, "RIGHT": 1}
    return sum(step[c] for c in commands)
