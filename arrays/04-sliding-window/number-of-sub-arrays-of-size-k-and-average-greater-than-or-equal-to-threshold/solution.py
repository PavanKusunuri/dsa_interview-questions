def num_of_subarrays(arr: list[int], k: int, threshold: int) -> int:
    need = k * threshold
    total = sum(arr[:k])
    count = int(total >= need)
    for i in range(k, len(arr)):
        total += arr[i] - arr[i - k]
        count += total >= need
    return count
