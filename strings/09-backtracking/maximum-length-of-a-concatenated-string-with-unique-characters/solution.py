def max_length(arr: list[str]) -> int:
    masks = [0]
    for word in arr:
        if len(set(word)) < len(word):
            continue
        bits = sum(1 << (ord(c) - ord("a")) for c in word)
        masks += [m | bits for m in masks if not m & bits]
    return max(bin(m).count("1") for m in masks)
