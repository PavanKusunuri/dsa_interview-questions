def minimum_time_to_initial_small(word: str, k: int) -> int:
    t = 1
    while not word.startswith(word[t * k:]):
        t += 1
    return t
