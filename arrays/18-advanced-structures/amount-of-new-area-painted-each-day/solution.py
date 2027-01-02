def amount_painted(paint):
    jump = {}
    result = []
    for start, end in paint:
        x = start
        fresh = 0
        while x < end:
            if x in jump:
                following = jump[x]
                jump[x] = max(following, end)
            else:
                following = x + 1
                jump[x] = end
                fresh += 1
            x = following
        result.append(fresh)
    return result
