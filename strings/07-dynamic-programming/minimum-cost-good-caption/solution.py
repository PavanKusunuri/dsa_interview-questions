def min_cost_good_caption(caption: str) -> str:
    n = len(caption)
    if n < 3:
        return ""
    codes = [ord(c) - 97 for c in caption]
    inf = float("inf")
    table = [None] * (n + 1)
    table[n] = [[inf, inf, 0] for _ in range(26)]
    for i in range(n - 1, -1, -1):
        nxt = table[i + 1]
        switch = [abs(codes[i] - d) + nxt[d][0] for d in range(26)]
        first = min(range(26), key=switch.__getitem__)
        second = min(switch[d] for d in range(26) if d != first)
        row = []
        for c in range(26):
            stay = abs(codes[i] - c)
            values = [stay + nxt[c][1], stay + nxt[c][2], stay + nxt[c][2]]
            values[2] = min(values[2], second if c == first else switch[first])
            row.append(values)
        table[i] = row
    result, letter, run = [], -1, 3
    for i in range(n):
        best, choice = inf, None
        for d in range(26):
            if d == letter:
                new_run = min(run + 1, 3)
            elif run == 3:
                new_run = 1
            else:
                continue
            value = abs(codes[i] - d) + table[i + 1][d][new_run - 1]
            if value < best:
                best, choice = value, (d, new_run)
        letter, run = choice
        result.append(chr(97 + letter))
    return "".join(result)
