def distinct_echo_substrings(text: str) -> int:
    n, found = len(text), set()
    for half in range(1, n // 2 + 1):
        run = 0
        for i in range(n - half):
            run = run + 1 if text[i] == text[i + half] else 0
            if run >= half:
                found.add(text[i - half + 1:i + half + 1])
    return len(found)
