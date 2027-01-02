def judge_point24(cards: list[int]) -> bool:
    def solve(values):
        if len(values) == 1:
            return abs(values[0] - 24) < 1e-6
        for i, a in enumerate(values):
            for j, b in enumerate(values):
                if i == j:
                    continue
                rest = [v for k, v in enumerate(values) if k not in (i, j)]
                results = [a + b, a - b, a * b]
                if abs(b) > 1e-9:
                    results.append(a / b)
                if any(solve(rest + [r]) for r in results):
                    return True
        return False

    return solve(cards)
