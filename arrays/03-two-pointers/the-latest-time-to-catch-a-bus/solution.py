def latest_time_catch_the_bus(buses: list[int], passengers: list[int], capacity: int) -> int:
    people = sorted(passengers)
    i = load = 0
    for bus in sorted(buses):
        load = 0
        while i < len(people) and load < capacity and people[i] <= bus:
            i += 1
            load += 1
    best = bus if load < capacity else people[i - 1]
    taken = set(people)
    while best in taken:
        best -= 1
    return best
