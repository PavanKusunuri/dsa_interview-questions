def trim_mean(arr: list[int]) -> float:
    cut = len(arr) // 20
    kept = sorted(arr)[cut:len(arr) - cut]
    return sum(kept) / len(kept)
