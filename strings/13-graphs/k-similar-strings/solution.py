def k_similarity(s1: str, s2: str) -> int:
    level, seen, swaps = [s1], {s1}, 0
    while level:
        following = []
        for state in level:
            if state == s2:
                return swaps
            i = next(k for k in range(len(state)) if state[k] != s2[k])
            for j in range(i + 1, len(state)):
                if state[j] == s2[i] and state[j] != s2[j]:
                    chars = list(state)
                    chars[i], chars[j] = chars[j], chars[i]
                    nxt = "".join(chars)
                    if nxt not in seen:
                        seen.add(nxt)
                        following.append(nxt)
        level, swaps = following, swaps + 1
    return -1
