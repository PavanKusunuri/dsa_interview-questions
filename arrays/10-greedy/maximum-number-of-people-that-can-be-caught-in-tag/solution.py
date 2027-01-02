def catch_maximum_amount_of_people(team, dist):
    catchers = [i for i, v in enumerate(team) if v]
    targets = [i for i, v in enumerate(team) if not v]
    i = j = caught = 0
    while i < len(catchers) and j < len(targets):
        if abs(catchers[i] - targets[j]) <= dist:
            caught += 1
            i += 1
            j += 1
        elif targets[j] < catchers[i]:
            j += 1
        else:
            i += 1
    return caught
