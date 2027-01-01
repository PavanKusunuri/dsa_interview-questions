def count_complete_substrings(word: str, k: int) -> int:
    def count(part: list[int]) -> int:
        total = 0
        for distinct in range(1, 27):
            size = distinct * k
            if size > len(part):
                break
            freq, exact = [0] * 26, 0
            for i, c in enumerate(part):
                exact += (freq[c] == k - 1) - (freq[c] == k)
                freq[c] += 1
                if i >= size:
                    old = part[i - size]
                    exact += (freq[old] == k + 1) - (freq[old] == k)
                    freq[old] -= 1
                total += i >= size - 1 and exact == distinct
        return total

    codes = [ord(c) - ord("a") for c in word]
    start = total = 0
    for i in range(1, len(codes) + 1):
        if i == len(codes) or abs(codes[i] - codes[i - 1]) > 2:
            total += count(codes[start:i])
            start = i
    return total
