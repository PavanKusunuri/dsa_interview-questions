def maximum_gain(s: str, x: int, y: int) -> int:
    score = 0
    pairs = [("ab", x), ("ba", y)]
    for pair, points in sorted(pairs, key=lambda p: -p[1]):
        stack = []
        for c in s:
            if stack and c == pair[1] and stack[-1] == pair[0]:
                stack.pop()
                score += points
            else:
                stack.append(c)
        s = "".join(stack)
    return score
