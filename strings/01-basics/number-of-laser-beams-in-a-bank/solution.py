def number_of_beams(bank: list[str]) -> int:
    total = previous = 0
    for row in bank:
        devices = row.count("1")
        if devices:
            total += previous * devices
            previous = devices
    return total
