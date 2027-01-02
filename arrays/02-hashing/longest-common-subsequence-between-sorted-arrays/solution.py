from collections import Counter

def longest_common_subsequence(arrays):
    count = Counter(x for array in arrays for x in array)
    return [x for x in arrays[0] if count[x] == len(arrays)]
