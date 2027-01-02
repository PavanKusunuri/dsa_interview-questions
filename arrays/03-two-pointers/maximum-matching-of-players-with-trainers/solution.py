def match_players_and_trainers(players: list[int], trainers: list[int]) -> int:
    players = sorted(players)
    matched = 0
    for capacity in sorted(trainers):
        if matched < len(players) and players[matched] <= capacity:
            matched += 1
    return matched
