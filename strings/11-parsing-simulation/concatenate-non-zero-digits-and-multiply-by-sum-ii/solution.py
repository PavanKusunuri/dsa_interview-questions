def sum_and_multiply_queries(s: str, queries: list[list[int]]) -> list[int]:
    mod = 10**9 + 7
    value, total, count, power = [0], [0], [0], [1]
    for c in s:
        d = int(c)
        value.append((value[-1] * 10 + d) % mod if d else value[-1])
        total.append(total[-1] + d)
        count.append(count[-1] + (d > 0))
        power.append(power[-1] * 10 % mod)
    return [(value[r + 1] - value[l] * power[count[r + 1] - count[l]]) * (total[r + 1] - total[l]) % mod
            for l, r in queries]
