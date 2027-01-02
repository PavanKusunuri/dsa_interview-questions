def make_similar(nums: list[int], target: list[int]) -> int:
    def ordered(values):
        return sorted(values, key=lambda x: (x % 2, x))

    return sum(abs(a - b) for a, b in zip(ordered(nums), ordered(target))) // 4
