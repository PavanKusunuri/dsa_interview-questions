def longest_decomposition(text: str) -> int:
    n, chunks, start = len(text), 0, 0
    for size_end in range(1, n // 2 + 1):
        if text[start:size_end] == text[n - size_end:n - start]:
            chunks += 2
            start = size_end
    return chunks + (start * 2 < n)
