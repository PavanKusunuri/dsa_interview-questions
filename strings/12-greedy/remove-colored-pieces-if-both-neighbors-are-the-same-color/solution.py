def winner_of_game(colors: str) -> bool:
    alice = bob = 0
    for i in range(1, len(colors) - 1):
        window = colors[i - 1:i + 2]
        alice += window == "AAA"
        bob += window == "BBB"
    return alice > bob
