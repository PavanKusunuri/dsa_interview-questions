def string_indices(words_container: list[str], words_query: list[str]) -> list[int]:
    root = {"best": min(range(len(words_container)), key=lambda i: len(words_container[i]))}
    for i, word in enumerate(words_container):
        node = root
        for c in reversed(word):
            if c not in node:
                node[c] = {"best": i}
            node = node[c]
            if len(word) < len(words_container[node["best"]]):
                node["best"] = i
    result = []
    for query in words_query:
        node = root
        for c in reversed(query):
            if c not in node:
                break
            node = node[c]
        result.append(node["best"])
    return result
