def push_dominoes(dominoes: str) -> str:
    chars = list("L" + dominoes + "R")
    left = 0
    for right in range(1, len(chars)):
        if chars[right] == ".":
            continue
        if chars[left] == chars[right]:
            chars[left + 1:right] = chars[left] * (right - left - 1)
        elif chars[left] == "R":
            i, j = left + 1, right - 1
            while i < j:
                chars[i], chars[j] = "R", "L"
                i += 1
                j -= 1
        left = right
    return "".join(chars[1:-1])
