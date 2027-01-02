def longest_subsequence(nums: list[int]) -> int:
    best = [[0] * 300 for _ in range(301)]
    answer = 0
    for x in nums:
        row = best[x]
        length = 1
        for d in range(299, -1, -1):
            if x - d >= 1 and best[x - d][d] >= length:
                length = best[x - d][d] + 1
            if d and x + d <= 300 and best[x + d][d] >= length:
                length = best[x + d][d] + 1
            if length > row[d]:
                row[d] = length
        answer = max(answer, row[0])
    return answer
