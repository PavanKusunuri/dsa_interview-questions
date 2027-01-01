def check_record_count(n: int) -> int:
    mod = 1_000_000_007
    state = [[1, 0, 0], [0, 0, 0]]
    for _ in range(n):
        new = [[0, 0, 0], [0, 0, 0]]
        for a in range(2):
            for late in range(3):
                ways = state[a][late]
                new[a][0] = (new[a][0] + ways) % mod
                if a == 0:
                    new[1][0] = (new[1][0] + ways) % mod
                if late < 2:
                    new[a][late + 1] = (new[a][late + 1] + ways) % mod
        state = new
    return sum(map(sum, state)) % mod
