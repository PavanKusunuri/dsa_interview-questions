def maximum_books(books):
    def staircase(top, length):
        length = min(length, top)
        return (2 * top - length + 1) * length // 2

    stack = []
    best = [0] * len(books)
    for i, x in enumerate(books):
        while stack and books[stack[-1]] - stack[-1] >= x - i:
            stack.pop()
        if stack:
            j = stack[-1]
            best[i] = best[j] + staircase(x, i - j)
        else:
            best[i] = staircase(x, i + 1)
        stack.append(i)
    return max(best)
