from random import randrange

def get_results(nums, queries):
    n = len(nums)
    left, right = [0] * (n + 1), [0] * (n + 1)
    size, value, total = [0] * (n + 1), [0, *nums], [0] * (n + 1)
    flipped = [False] * (n + 1)

    def pull(t):
        size[t] = 1 + size[left[t]] + size[right[t]]
        total[t] = value[t] ^ total[left[t]] ^ total[right[t]]

    def push(t):
        if flipped[t]:
            left[t], right[t] = right[t], left[t]
            flipped[left[t]] = not flipped[left[t]]
            flipped[right[t]] = not flipped[right[t]]
            flipped[t] = False

    def build(low, high):
        if low > high:
            return 0
        mid = (low + high) // 2
        left[mid], right[mid] = build(low, mid - 1), build(mid + 1, high)
        pull(mid)
        return mid

    def split(t, count):
        if not t:
            return 0, 0
        push(t)
        if size[left[t]] >= count:
            first, left[t] = split(left[t], count)
            pull(t)
            return first, t
        right[t], rest = split(right[t], count - size[left[t]] - 1)
        pull(t)
        return t, rest

    def merge(a, b):
        if not a or not b:
            return a or b
        if randrange(size[a] + size[b]) < size[a]:
            push(a)
            right[a] = merge(right[a], b)
            pull(a)
            return a
        push(b)
        left[b] = merge(a, left[b])
        pull(b)
        return b

    root = build(1, n)
    answers = []
    for kind, x, y in queries:
        low, high = (x, x) if kind == 1 else (x, y)
        before, rest = split(root, low)
        middle, after = split(rest, high - low + 1)
        if kind == 1:
            value[middle] = total[middle] = y
        elif kind == 2:
            answers.append(total[middle])
        else:
            flipped[middle] = not flipped[middle]
        root = merge(merge(before, middle), after)
    return answers
