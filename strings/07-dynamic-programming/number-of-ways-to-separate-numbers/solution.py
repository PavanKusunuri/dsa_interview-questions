def number_of_combinations(num: str) -> int:
    mod, n = 10**9 + 7, len(num)
    total = [[0] * (n + 1) for _ in range(n + 1)]
    for end in range(1, n + 1):
        row = total[end]
        for length in range(1, end + 1):
            start, ways = end - length, 0
            if num[start] != "0":
                if start == 0:
                    ways = 1
                else:
                    ways = total[start][min(length - 1, start)]
                    if length <= start and num[start - length:start] <= num[start:end]:
                        ways += total[start][length] - total[start][length - 1]
            row[length] = (row[length - 1] + ways) % mod
    return total[n][n]
