def length_after_general_transformations(s: str, t: int, nums: list[int]) -> int:
    mod = 10**9 + 7
    step = [[0] * 26 for _ in range(26)]
    for i, k in enumerate(nums):
        for d in range(1, k + 1):
            step[i][(i + d) % 26] += 1
    vector = [0] * 26
    for c in s:
        vector[ord(c) - 97] += 1

    def multiply(a: list[list[int]], b: list[list[int]]) -> list[list[int]]:
        columns = list(zip(*b))
        return [[sum(x * y for x, y in zip(row, col)) % mod for col in columns] for row in a]

    while t:
        if t & 1:
            vector = multiply([vector], step)[0]
        t >>= 1
        if t:
            step = multiply(step, step)
    return sum(vector) % mod
