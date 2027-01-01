def find_replace_string(s: str, indices: list[int], sources: list[str], targets: list[str]) -> str:
    matches = {i: (src, dst) for i, src, dst in zip(indices, sources, targets)
               if s.startswith(src, i)}
    result, i = [], 0
    while i < len(s):
        if i in matches:
            src, dst = matches[i]
            result.append(dst)
            i += len(src)
        else:
            result.append(s[i])
            i += 1
    return "".join(result)
