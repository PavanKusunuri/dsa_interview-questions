def assign_elements(groups: list[int], elements: list[int]) -> list[int]:
    top = max(groups)
    owner = [-1] * (top + 1)
    done = set()
    for i, e in enumerate(elements):
        if e in done or e > top:
            continue
        done.add(e)
        for m in range(e, top + 1, e):
            if owner[m] < 0:
                owner[m] = i
    return [owner[g] for g in groups]
