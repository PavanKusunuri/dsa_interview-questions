def generate_possible_next_moves(state: str) -> list[str]:
    return [state[:i] + "--" + state[i + 2:]
            for i in range(len(state) - 1) if state[i:i + 2] == "++"]
