def split_looped_string(strs: list[str]) -> str:
    best_way = [max(s, s[::-1]) for s in strs]
    answer = ""
    for i, s in enumerate(strs):
        rest = "".join(best_way[i + 1:] + best_way[:i])
        for t in (s, s[::-1]):
            for k in range(len(t)):
                answer = max(answer, t[k:] + rest + t[:k])
    return answer
