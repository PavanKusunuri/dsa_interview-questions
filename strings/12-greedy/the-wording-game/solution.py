def can_alice_win(a: list[str], b: list[str]) -> bool:
    lists = (a, b)
    at = [1, 0]
    current, turn = a[0], 1
    while True:
        words = lists[turn]
        while at[turn] < len(words) and words[at[turn]] <= current:
            at[turn] += 1
        if at[turn] == len(words) or ord(words[at[turn]][0]) - ord(current[0]) > 1:
            return turn == 1
        current, turn = words[at[turn]], 1 - turn
