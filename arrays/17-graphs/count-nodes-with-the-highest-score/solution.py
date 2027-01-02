def count_highest_score_nodes(parents: list[int]) -> int:
    n = len(parents)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[parents[i]].append(i)
    order = [0]
    for node in order:
        order.extend(children[node])
    size = [1] * n
    for node in reversed(order[1:]):
        size[parents[node]] += size[node]
    scores = []
    for node in range(n):
        score = (n - size[node]) or 1
        for child in children[node]:
            score *= size[child]
        scores.append(score)
    return scores.count(max(scores))
