def maximum_m_e_x(nums: list[int]) -> list[int]:
    n = len(nums)
    rest = [0] * n
    present = [False] * (n + 2)
    mex = 0
    for i in range(n - 1, -1, -1):
        if nums[i] <= n:
            present[nums[i]] = True
        while present[mex]:
            mex += 1
        rest[i] = mex
    result = []
    mark = [-1] * (n + 1)
    i = 0
    while i < n:
        target = need = rest[i]
        if not target:
            i += 1
        while need:
            x = nums[i]
            if x < target and mark[x] != len(result):
                mark[x] = len(result)
                need -= 1
            i += 1
        result.append(target)
    return result
