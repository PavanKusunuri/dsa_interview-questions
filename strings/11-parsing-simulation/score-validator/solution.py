def score_validator(events: list[str]) -> list[int]:
    score = wickets = 0
    for event in events:
        if wickets == 10:
            break
        if event == "W":
            wickets += 1
        elif event in ("WD", "NB"):
            score += 1
        else:
            score += int(event)
    return [score, wickets]
