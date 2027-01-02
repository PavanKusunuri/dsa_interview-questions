def find_winning_player(skills: list[int], k: int) -> int:
    winner = streak = 0
    for i in range(1, len(skills)):
        if skills[i] > skills[winner]:
            winner, streak = i, 1
        else:
            streak += 1
        if streak >= k:
            break
    return winner
