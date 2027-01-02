def find_subsequences(nums: list[int]) -> list[list[int]]:
    result, path = [], []

    def go(start):
        if len(path) > 1:
            result.append(path[:])
        used = set()
        for i in range(start, len(nums)):
            if nums[i] in used or (path and nums[i] < path[-1]):
                continue
            used.add(nums[i])
            path.append(nums[i])
            go(i + 1)
            path.pop()

    go(0)
    return result
