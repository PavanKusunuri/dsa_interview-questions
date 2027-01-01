def length_longest_path(text: str) -> int:
    lengths = {0: 0}
    best = 0
    for line in text.split("\n"):
        name = line.lstrip("\t")
        depth = len(line) - len(name)
        if "." in name:
            best = max(best, lengths[depth] + len(name))
        else:
            lengths[depth + 1] = lengths[depth] + len(name) + 1
    return best
