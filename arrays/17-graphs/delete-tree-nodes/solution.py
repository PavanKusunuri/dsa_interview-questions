def delete_tree_nodes(nodes, parent, value):
    children = [[] for _ in range(nodes)]
    for i in range(1, nodes):
        children[parent[i]].append(i)
    order = [0]
    for node in order:
        order += children[node]
    total, count = value[:], [1] * nodes
    for node in reversed(order):
        if total[node] == 0:
            count[node] = 0
        if node:
            total[parent[node]] += total[node]
            count[parent[node]] += count[node]
    return count[0]
