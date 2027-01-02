def get_winner(arr: list[int], k: int) -> int:
    best, wins = arr[0], 0
    for x in arr[1:]:
        if x > best:
            best, wins = x, 1
        else:
            wins += 1
        if wins == k:
            break
    return best
