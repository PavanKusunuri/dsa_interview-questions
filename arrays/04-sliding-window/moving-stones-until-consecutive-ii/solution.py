def num_moves_stones_i_i(stones: list[int]) -> list[int]:
    s = sorted(stones)
    n = len(s)
    most = max(s[-1] - s[1], s[-2] - s[0]) - n + 2
    least, i = n, 0
    for j in range(n):
        while s[j] - s[i] + 1 > n:
            i += 1
        inside = j - i + 1
        if inside == n - 1 and s[j] - s[i] + 1 == n - 1:
            least = min(least, 2)  # the one stone outside cannot jump straight in
        else:
            least = min(least, n - inside)
    return [least, most]
