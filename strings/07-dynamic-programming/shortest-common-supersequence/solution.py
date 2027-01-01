def shortest_common_supersequence(str1: str, str2: str) -> str:
    n, m = len(str1), len(str2)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if str1[i - 1] == str2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    result, i, j = [], n, m
    while i and j:
        if str1[i - 1] == str2[j - 1]:
            result.append(str1[i - 1])
            i, j = i - 1, j - 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
            result.append(str1[i])
        else:
            j -= 1
            result.append(str2[j])
    return str1[:i] + str2[:j] + "".join(reversed(result))
