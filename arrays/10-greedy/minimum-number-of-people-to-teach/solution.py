from collections import Counter

def minimum_teachings(n: int, languages: list[list[int]], friendships: list[list[int]]) -> int:
    known = [set(l) for l in languages]
    stuck = set()
    for u, v in friendships:
        if not known[u - 1] & known[v - 1]:
            stuck |= {u - 1, v - 1}
    if not stuck:
        return 0
    return len(stuck) - max(Counter(lang for u in stuck for lang in known[u]).values())
