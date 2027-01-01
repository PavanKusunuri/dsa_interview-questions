from collections import deque

def min_valid_strings(words: list[str], target: str) -> int:
    children, fail, depth = [{}], [0], [0]
    for word in words:
        node = 0
        for c in word:
            if c not in children[node]:
                children[node][c] = len(children)
                children.append({})
                fail.append(0)
                depth.append(depth[node] + 1)
            node = children[node][c]
    queue = deque(children[0].values())
    while queue:
        node = queue.popleft()
        for c, child in children[node].items():
            f = fail[node]
            while f and c not in children[f]:
                f = fail[f]
            fail[child] = children[f].get(c, 0)
            queue.append(child)
    dp = [0] * (len(target) + 1)
    node = 0
    for i, c in enumerate(target):
        while node and c not in children[node]:
            node = fail[node]
        node = children[node].get(c, 0)
        if not node:
            return -1
        dp[i + 1] = dp[i + 1 - depth[node]] + 1
    return dp[-1]
