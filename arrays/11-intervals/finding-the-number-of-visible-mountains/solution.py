from collections import Counter
from math import inf

def visible_mountains(peaks):
    count = Counter((x - y, x + y) for x, y in peaks)
    reach = -inf
    visible = 0
    for start, end in sorted(count, key=lambda i: (i[0], -i[1])):
        if end > reach:
            reach = end
            visible += count[start, end] == 1
    return visible
