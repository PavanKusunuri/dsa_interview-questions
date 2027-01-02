def get_max_function_value(receiver: list[int], k: int) -> int:
    n = len(receiver)
    jump, gained = receiver[:], receiver[:]
    at, score = list(range(n)), list(range(n))
    while k:
        if k & 1:
            score = [s + gained[a] for s, a in zip(score, at)]
            at = [jump[a] for a in at]
        gained = [g + gained[j] for g, j in zip(gained, jump)]
        jump = [jump[j] for j in jump]
        k >>= 1
    return max(score)
