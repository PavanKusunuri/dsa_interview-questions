def most_points(questions: list[list[int]]) -> int:
    n = len(questions)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        points, skip = questions[i]
        best[i] = max(best[i + 1], points + best[min(n, i + skip + 1)])
    return best[0]
