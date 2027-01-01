from collections import deque

def aho_corasick(text: str, patterns: list[str]) -> list[int]:
    children, fail, output = [{}], [0], [[]]
    for index, pattern in enumerate(patterns):
        node = 0
        for c in pattern:
            if c not in children[node]:
                children[node][c] = len(children)
                children.append({})
                fail.append(0)
                output.append([])
            node = children[node][c]
        output[node].append(index)

    queue = deque(children[0].values())
    while queue:
        node = queue.popleft()
        for c, child in children[node].items():
            link = fail[node]
            while link and c not in children[link]:
                link = fail[link]
            fail[child] = children[link].get(c, 0)
            output[child] += output[fail[child]]
            queue.append(child)

    counts, node = [0] * len(patterns), 0
    for c in text:
        while node and c not in children[node]:
            node = fail[node]
        node = children[node].get(c, 0)
        for index in output[node]:
            counts[index] += 1
    return counts
