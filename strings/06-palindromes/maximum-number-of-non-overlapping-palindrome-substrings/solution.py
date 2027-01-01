def max_palindromes(s: str, k: int) -> int:
    count, start = 0, 0
    for end in range(k, len(s) + 1):
        for length in (k, k + 1):
            begin = end - length
            if begin >= start and s[begin:end] == s[begin:end][::-1]:
                count, start = count + 1, end
                break
    return count
