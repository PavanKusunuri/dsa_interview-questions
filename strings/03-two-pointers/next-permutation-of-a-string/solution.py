def next_permutation(s: str) -> str:
    chars = list(s)
    i = len(chars) - 2
    while i >= 0 and chars[i] >= chars[i + 1]:
        i -= 1
    if i >= 0:
        j = len(chars) - 1
        while chars[j] <= chars[i]:
            j -= 1
        chars[i], chars[j] = chars[j], chars[i]
    chars[i + 1:] = chars[i + 1:][::-1]
    return "".join(chars)
