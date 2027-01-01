def count_winning_sequences(s: str) -> int:
    mod = 10**9 + 7
    order = "FWE"
    dp: dict[tuple, int] = {(0, -1): 1}
    for c in s:
        alice = order.index(c)
        new: dict[tuple, int] = {}
        for (score, last), ways in dp.items():
            for bob in range(3):
                if bob == last:
                    continue
                gain = (0, 1, -1)[(bob - alice) % 3]
                key = (score + gain, bob)
                new[key] = (new.get(key, 0) + ways) % mod
        dp = new
    return sum(ways for (score, _), ways in dp.items() if score > 0) % mod
