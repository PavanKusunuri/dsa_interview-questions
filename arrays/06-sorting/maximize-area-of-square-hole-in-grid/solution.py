def maximize_square_hole_area(n: int, m: int, hBars: list[int], vBars: list[int]) -> int:
    def span(bars):
        best = run = previous = 0
        for bar in sorted(bars):
            run = run + 1 if bar == previous + 1 else 1
            previous = bar
            best = max(best, run)
        return best + 1

    return min(span(hBars), span(vBars)) ** 2
