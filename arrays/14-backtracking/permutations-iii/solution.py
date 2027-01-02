def permute(n):
    result, path, used = [], [], set()

    def extend():
        if len(path) == n:
            result.append(path[:])
            return
        for x in range(1, n + 1):
            if x not in used and (not path or (path[-1] + x) % 2):
                used.add(x)
                path.append(x)
                extend()
                path.pop()
                used.remove(x)

    extend()
    return result
