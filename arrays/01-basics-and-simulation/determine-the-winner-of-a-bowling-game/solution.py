def is_winner(player1: list[int], player2: list[int]) -> int:
    def score(pins):
        return sum(x * (2 if 10 in pins[max(0, i - 2):i] else 1) for i, x in enumerate(pins))

    a, b = score(player1), score(player2)
    return 0 if a == b else 1 if a > b else 2
