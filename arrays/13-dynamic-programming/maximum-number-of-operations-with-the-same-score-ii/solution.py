def max_operations(nums: list[int]) -> int:
    n = len(nums)

    def solve(score):
        older, newer = [0] * (n + 1), [0] * n
        for length in range(2, n + 1):
            row = []
            for i in range(n - length + 1):
                end = i + length - 1
                best = 0
                if nums[i] + nums[i + 1] == score:
                    best = older[i + 2] + 1
                if nums[end - 1] + nums[end] == score:
                    best = max(best, older[i] + 1)
                if nums[i] + nums[end] == score:
                    best = max(best, older[i + 1] + 1)
                row.append(best)
            older, newer = newer, row
        return newer[0]

    return max(solve(s) for s in {nums[0] + nums[1], nums[-1] + nums[-2], nums[0] + nums[-1]})
