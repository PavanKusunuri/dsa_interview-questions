def count_prefix_suffix_pairs_small(words: list[str]) -> int:
    return sum(w.startswith(p) and w.endswith(p)
               for j, w in enumerate(words) for p in words[:j])
