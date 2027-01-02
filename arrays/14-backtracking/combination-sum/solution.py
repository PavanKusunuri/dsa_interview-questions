def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    nums = sorted(candidates)
    result, path = [], []

    def go(start, rest):
        if rest == 0:
            result.append(path[:])
        for i in range(start, len(nums)):
            if nums[i] > rest:
                break
            path.append(nums[i])
            go(i, rest - nums[i])
            path.pop()

    go(0, target)
    return result
