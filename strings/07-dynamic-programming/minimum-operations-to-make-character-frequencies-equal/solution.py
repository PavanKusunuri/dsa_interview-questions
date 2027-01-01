from collections import Counter

def make_string_good(s: str) -> int:
    count = Counter(s)
    f = [count[chr(97 + i)] for i in range(26)]
    best = len(s)
    for target in range(1, max(f) + 1):
        after2, after1 = 0, min(f[25], abs(target - f[25]))
        for i in range(24, -1, -1):
            here = min(f[i], abs(target - f[i])) + after1
            if f[i + 1] < target:
                need = target - f[i + 1]
                give = f[i] - target if f[i] > target else f[i]
                here = min(here, max(need, give) + after2)
            after2, after1 = after1, here
        best = min(best, after1)
    return best
