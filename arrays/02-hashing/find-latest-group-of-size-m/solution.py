def find_latest_step(arr: list[int], m: int) -> int:
    n = len(arr)
    length = [0] * (n + 2)
    count = [0] * (n + 1)
    latest = -1
    for step, i in enumerate(arr, 1):
        left, right = length[i - 1], length[i + 1]
        size = left + right + 1
        length[i - left] = length[i + right] = length[i] = size
        count[left] -= 1
        count[right] -= 1
        count[size] += 1
        if count[m] > 0:
            latest = step
    return latest
