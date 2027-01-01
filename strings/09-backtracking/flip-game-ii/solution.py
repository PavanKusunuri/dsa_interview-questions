from functools import lru_cache

def can_win(current_state: str) -> bool:
    @lru_cache(maxsize=None)
    def win(state: str) -> bool:
        return any(state[i:i + 2] == "++" and not win(state[:i] + "--" + state[i + 2:])
                   for i in range(len(state) - 1))
    return win(current_state)
