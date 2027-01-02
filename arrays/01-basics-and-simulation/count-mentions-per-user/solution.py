def count_mentions(numberOfUsers: int, events: list[list[str]]) -> list[int]:
    back = [0] * numberOfUsers
    mentions = [0] * numberOfUsers
    for kind, time, value in sorted(events, key=lambda e: (int(e[1]), e[0] != "OFFLINE")):
        time = int(time)
        if kind == "OFFLINE":
            back[int(value)] = time + 60
        elif value == "ALL":
            mentions = [m + 1 for m in mentions]
        elif value == "HERE":
            mentions = [m + (back[i] <= time) for i, m in enumerate(mentions)]
        else:
            for token in value.split():
                mentions[int(token[2:])] += 1
    return mentions
