def check_possibility(nums: list[int]) -> bool:
    a = list(nums)
    changed = False
    for i in range(1, len(a)):
        if a[i] >= a[i - 1]:
            continue
        if changed:
            return False
        changed = True
        if i >= 2 and a[i] < a[i - 2]:
            a[i] = a[i - 1]
    return True
