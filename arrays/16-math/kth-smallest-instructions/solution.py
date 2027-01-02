from math import comb

def kth_smallest_path(destination: list[int], k: int) -> str:
    down, right = destination
    path = []
    while down or right:
        starting_h = comb(down + right - 1, down) if right else 0
        if k <= starting_h:
            path.append("H")
            right -= 1
        else:
            k -= starting_h
            path.append("V")
            down -= 1
    return "".join(path)
