def minimize_concatenated_length(words: list[str]) -> int:
    best = {(words[0][0], words[0][-1]): len(words[0])}
    for w in words[1:]:
        new: dict[tuple, int] = {}
        for (first, last), length in best.items():
            for key, total in (((first, w[-1]), length + len(w) - (last == w[0])),
                               ((w[0], last), length + len(w) - (w[-1] == first))):
                if total < new.get(key, float("inf")):
                    new[key] = total
        best = new
    return min(best.values())
