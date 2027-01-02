def can_reach(arr: list[int], start: int) -> bool:
    stack, seen = [start], set()
    while stack:
        i = stack.pop()
        if not 0 <= i < len(arr) or i in seen:
            continue
        if arr[i] == 0:
            return True
        seen.add(i)
        stack += [i + arr[i], i - arr[i]]
    return False
