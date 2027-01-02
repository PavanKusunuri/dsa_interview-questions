from collections import defaultdict

def get_distances(arr: list[int]) -> list[int]:
    places = defaultdict(list)
    for i, x in enumerate(arr):
        places[x].append(i)
    result = [0] * len(arr)
    for indices in places.values():
        total, before = sum(indices), 0
        for k, i in enumerate(indices):
            after = total - before - i
            result[i] = i * k - before + after - i * (len(indices) - k - 1)
            before += i
    return result
