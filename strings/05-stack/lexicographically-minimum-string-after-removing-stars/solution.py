def clear_stars(s: str) -> str:
    stacks: list[list[int]] = [[] for _ in range(26)]
    keep = [True] * len(s)
    for i, c in enumerate(s):
        if c == "*":
            keep[i] = False
            smallest = next(stack for stack in stacks if stack)
            keep[smallest.pop()] = False
        else:
            stacks[ord(c) - 97].append(i)
    return "".join(c for c, k in zip(s, keep) if k)
