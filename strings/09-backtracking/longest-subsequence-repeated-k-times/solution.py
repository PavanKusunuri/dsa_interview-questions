def longest_subsequence_repeated_k(s: str, k: int) -> str:
    letters = sorted(c for c in set(s) if s.count(c) >= k)

    def repeats(seq: str) -> bool:
        rest = iter(s)
        return all(c in rest for c in seq * k)

    queue = [""]
    for base in queue:
        queue.extend(base + c for c in letters if repeats(base + c))
    return queue[-1]
