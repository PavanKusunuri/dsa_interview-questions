from itertools import accumulate

def get_modified_array(length, updates):
    change = [0] * (length + 1)
    for start, end, inc in updates:
        change[start] += inc
        change[end + 1] -= inc
    return list(accumulate(change[:-1]))
