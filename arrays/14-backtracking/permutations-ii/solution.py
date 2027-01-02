from collections import Counter

def permute_unique(nums: list[int]) -> list[list[int]]:
    count = Counter(nums)
    result, path = [], []

    def go():
        if len(path) == len(nums):
            result.append(path[:])
        for x in count:
            if count[x]:
                count[x] -= 1
                path.append(x)
                go()
                path.pop()
                count[x] += 1

    go()
    return result
