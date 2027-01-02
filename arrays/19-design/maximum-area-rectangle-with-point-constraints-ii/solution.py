from itertools import pairwise, groupby

def max_rectangle_area(xCoord: list[int], yCoord: list[int]) -> int:
    heights = sorted(set(yCoord))
    index = {y: i for i, y in enumerate(heights)}
    size = len(heights)
    tree = [-1] * (2 * size)

    def update(i, value):
        i += size
        while i:
            tree[i] = max(tree[i], value)
            i //= 2

    def query(low, high):
        best = -1
        low += size
        high += size + 1
        while low < high:
            if low & 1:
                best = max(best, tree[low])
                low += 1
            if high & 1:
                high -= 1
                best = max(best, tree[high])
            low //= 2
            high //= 2
        return best

    pairs = {}
    answer = -1
    for x, group in groupby(sorted(zip(xCoord, yCoord)), key=lambda p: p[0]):
        column = [index[y] for _, y in group]
        for a, b in pairwise(column):
            if a in pairs:
                left, top = pairs[a]
                if top == b and query(a, b) == left:
                    answer = max(answer, (x - left) * (heights[b] - heights[a]))
        for a, b in pairwise(column):
            pairs[a] = (x, b)
        for i in column:
            update(i, x)
    return answer
