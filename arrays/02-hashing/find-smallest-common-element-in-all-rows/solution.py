from collections import Counter

def smallest_common_element(mat):
    count = Counter(x for row in mat for x in row)
    return next((x for x in mat[0] if count[x] == len(mat)), -1)
