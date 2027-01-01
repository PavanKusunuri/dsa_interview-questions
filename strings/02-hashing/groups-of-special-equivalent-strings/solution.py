def num_special_equiv_groups(words: list[str]) -> int:
    return len({("".join(sorted(w[::2])), "".join(sorted(w[1::2]))) for w in words})
