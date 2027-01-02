from bisect import bisect_left, bisect_right
from itertools import accumulate

def maximum_beauty(flowers: list[int], new_flowers: int, target: int, full: int, partial: int) -> int:
    s = sorted(min(f, target) for f in flowers)
    n = len(s)
    prefix = list(accumulate(s, initial=0))
    level = [s[i] * (i + 1) - prefix[i + 1] for i in range(n)]  # cost to level the first i + 1
    done = n - bisect_left(s, target)
    rest, best = new_flowers, 0
    for complete in range(done, n + 1):
        if complete > done:
            rest -= target - s[n - complete]
            if rest < 0:
                break
        value = complete * full
        if complete < n:
            i = bisect_right(level, rest, 0, n - complete)
            value += min(target - 1, (rest + prefix[i]) // i) * partial
        best = max(best, value)
    return best
