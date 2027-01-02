def num_rescue_boats(people: list[int], limit: int) -> int:
    people = sorted(people)
    light, heavy, boats = 0, len(people) - 1, 0
    while light <= heavy:
        if people[light] + people[heavy] <= limit:
            light += 1
        heavy -= 1
        boats += 1
    return boats
