from bisect import bisect_right
from itertools import accumulate

def max_number_of_apples(weight):
    return bisect_right(list(accumulate(sorted(weight))), 5000)
