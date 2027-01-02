def max_total(nums: list[int], s: str) -> int:
    total = i = 0
    n = len(s)
    while i < n:
        if s[i] == "0":
            i += 1
            continue
        j = i
        while j < n and s[j] == "1":
            j += 1
        if i:
            window = nums[i - 1:j]
            total += sum(window) - min(window)
        else:
            total += sum(nums[i:j])
        i = j
    return total
