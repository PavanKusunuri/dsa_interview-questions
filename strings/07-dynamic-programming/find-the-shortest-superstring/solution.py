def shortest_superstring(words: list[str]) -> str:
    n = len(words)
    overlap = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            if i == j:
                continue
            for k in range(min(len(words[i]), len(words[j])), 0, -1):
                if words[i].endswith(words[j][:k]):
                    overlap[i][j] = k
                    break
    best = {(1 << i, i): word for i, word in enumerate(words)}
    for mask in range(1, 1 << n):
        for last in range(n):
            if (mask, last) not in best:
                continue
            for nxt in range(n):
                if mask >> nxt & 1:
                    continue
                candidate = best[mask, last] + words[nxt][overlap[last][nxt]:]
                key = (mask | 1 << nxt, nxt)
                if key not in best or len(candidate) < len(best[key]):
                    best[key] = candidate
    return min((best[(1 << n) - 1, i] for i in range(n)), key=len)

def superstring_length(words: list[str]) -> int:
    result = shortest_superstring(words)
    return len(result) if all(w in result for w in words) else -1
