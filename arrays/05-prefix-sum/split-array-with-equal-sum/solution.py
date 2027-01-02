from itertools import accumulate

def split_array(nums):
    prefix = list(accumulate(nums))
    n = len(nums)
    for j in range(3, n - 3):
        left = {prefix[i - 1] for i in range(1, j - 1) if prefix[i - 1] == prefix[j - 1] - prefix[i]}
        for k in range(j + 2, n - 1):
            third = prefix[k - 1] - prefix[j]
            if third == prefix[-1] - prefix[k] and third in left:
                return True
    return False
