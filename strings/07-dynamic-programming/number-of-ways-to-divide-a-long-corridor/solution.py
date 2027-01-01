def number_of_ways(corridor: str) -> int:
    seats = [i for i, c in enumerate(corridor) if c == "S"]
    if not seats or len(seats) % 2:
        return 0
    ways = 1
    for i in range(2, len(seats), 2):
        ways = ways * (seats[i] - seats[i - 1]) % (10**9 + 7)
    return ways
