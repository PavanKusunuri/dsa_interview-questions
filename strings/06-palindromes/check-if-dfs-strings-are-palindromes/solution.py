def find_dfs_palindromes(parent: list[int], s: str) -> list[bool]:
    n = len(parent)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[parent[i]].append(i)
    start, end, out = [0] * n, [0] * n, []
    stack = [(0, False)]
    while stack:
        node, done = stack.pop()
        if done:
            out.append(s[node])
            end[node] = len(out)
        else:
            start[node] = len(out)
            stack.append((node, True))
            stack.extend((child, False) for child in reversed(children[node]))
    text = "#" + "#".join(out) + "#"
    radius, centre, right = [0] * len(text), 0, 0
    for i in range(len(text)):
        r = min(radius[2 * centre - i], right - i) if i < right else 0
        while i - r - 1 >= 0 and i + r + 1 < len(text) and text[i - r - 1] == text[i + r + 1]:
            r += 1
        radius[i] = r
        if i + r > right:
            centre, right = i, i + r
    return [radius[start[x] + end[x]] >= end[x] - start[x] for x in range(n)]
