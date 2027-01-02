def max_selected_elements(nums: list[int]) -> int:
    run = {}
    for x in sorted(nums):
        run[x + 1] = run.get(x, 0) + 1
        run[x] = run.get(x - 1, 0) + 1
    return max(run.values())
