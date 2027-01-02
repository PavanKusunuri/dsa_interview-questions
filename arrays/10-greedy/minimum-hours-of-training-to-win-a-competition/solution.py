def min_number_of_hours(initial_energy: int, initial_experience: int, energy: list[int], experience: list[int]) -> int:
    hours = max(0, sum(energy) + 1 - initial_energy)
    current = initial_experience
    for e in experience:
        if current <= e:
            hours += e + 1 - current
            current = e + 1
        current += e
    return hours
