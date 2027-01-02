def maximum_coins(coins: list[list[int]], k: int) -> int:
    def starting_at_left(segments):
        segments.sort()
        best = total = j = 0
        for left, right, value in segments:
            end = left + k - 1
            while j < len(segments) and segments[j][1] <= end:
                a, b, c = segments[j]
                total += (b - a + 1) * c
                j += 1
            partial = 0
            if j < len(segments) and segments[j][0] <= end:
                partial = (end - segments[j][0] + 1) * segments[j][2]
            best = max(best, total + partial)
            total -= (right - left + 1) * value
        return best

    return max(
        starting_at_left([list(s) for s in coins]),
        starting_at_left([[-r, -l, c] for l, r, c in coins]),
    )
