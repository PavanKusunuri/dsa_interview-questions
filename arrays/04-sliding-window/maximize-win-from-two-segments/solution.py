def maximize_win(prize_positions: list[int], k: int) -> int:
    best = [0] * (len(prize_positions) + 1)
    left = answer = 0
    for right, x in enumerate(prize_positions):
        while x - prize_positions[left] > k:
            left += 1
        size = right - left + 1
        answer = max(answer, size + best[left])
        best[right + 1] = max(best[right], size)
    return answer
