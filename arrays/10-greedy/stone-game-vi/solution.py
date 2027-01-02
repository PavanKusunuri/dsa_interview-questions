def stone_game_v_i(alice_values: list[int], bob_values: list[int]) -> int:
    order = sorted(zip(alice_values, bob_values), key=sum, reverse=True)
    score = sum(a for a, _ in order[::2]) - sum(b for _, b in order[1::2])
    return (score > 0) - (score < 0)
