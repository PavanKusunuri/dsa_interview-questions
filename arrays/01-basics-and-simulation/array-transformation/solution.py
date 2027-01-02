def transform_array(arr):
    while True:
        following = arr[:]
        for i in range(1, len(arr) - 1):
            a, b, c = arr[i - 1], arr[i], arr[i + 1]
            following[i] += (b < a and b < c) - (b > a and b > c)
        if following == arr:
            return arr
        arr = following
