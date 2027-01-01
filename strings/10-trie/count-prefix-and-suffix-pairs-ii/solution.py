def count_prefix_suffix_pairs(words: list[str]) -> int:
    root: dict = {}
    total = 0
    for w in words:
        node = root
        for pair in zip(w, reversed(w)):
            node = node.setdefault(pair, {})
            total += node.get("end", 0)
        node["end"] = node.get("end", 0) + 1
    return total
