def min_number_of_frogs(croak_of_frogs: str) -> int:
    counts = [0] * 5
    active = best = 0
    for c in croak_of_frogs:
        stage = "croak".index(c)
        counts[stage] += 1
        if stage == 0:
            active += 1
            best = max(best, active)
        elif counts[stage] > counts[stage - 1]:
            return -1
        elif stage == 4:
            active -= 1
    return best if active == 0 else -1
