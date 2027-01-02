def first_day_been_in_all_rooms(next_visit: list[int]) -> int:
    MOD = 10**9 + 7
    day = [0] * len(next_visit)
    for i in range(1, len(next_visit)):
        day[i] = (2 * day[i - 1] - day[next_visit[i - 1]] + 2) % MOD
    return day[-1]
