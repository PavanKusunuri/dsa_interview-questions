def die_simulator(n: int, roll_max: list[int]) -> int:
    MOD = 10**9 + 7
    ends = [[0] * (n + 1) for _ in range(6)]
    total = [1] + [0] * n
    for length in range(1, n + 1):
        for face in range(6):
            count = total[length - 1] - (ends[face][length - 1] if length > 1 else 0)
            if length > 1:
                count += ends[face][length - 1]
                past = length - 1 - roll_max[face]
                if past >= 0:
                    # remove sequences that would make the run one too long
                    count -= total[past] - (ends[face][past] if past else 0)
            ends[face][length] = count % MOD
        total[length] = sum(ends[face][length] for face in range(6)) % MOD
    return total[n]
