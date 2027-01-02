def find_content_children(g: list[int], s: list[int]) -> int:
    children = sorted(g)
    fed = 0
    for size in sorted(s):
        if fed < len(children) and size >= children[fed]:
            fed += 1
    return fed
