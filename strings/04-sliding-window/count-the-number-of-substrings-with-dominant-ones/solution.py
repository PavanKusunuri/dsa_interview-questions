def number_of_dominant_substrings(s: str) -> int:
    n = len(s)
    zeros = [i for i, c in enumerate(s) if c == "0"] + [n]
    total = first = 0
    for start in range(n):
        while zeros[first] < start:
            first += 1
        total += zeros[first] - start
        k = 1
        while k * k <= n and first + k - 1 < len(zeros) - 1:
            low, high = zeros[first + k - 1], zeros[first + k]
            total += max(0, high - max(low, start + k * k + k - 1))
            k += 1
    return total
