def arrays_intersection(arr1, arr2, arr3):
    second, third = set(arr2), set(arr3)
    return [x for x in arr1 if x in second and x in third]
