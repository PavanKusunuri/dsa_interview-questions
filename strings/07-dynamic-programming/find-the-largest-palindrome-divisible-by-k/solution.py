def largest_k_palindrome(n: int, k: int) -> str:
    half = (n + 1) // 2
    power = [1] * n
    for i in range(1, n):
        power[i] = power[i - 1] * 10 % k
    weight = [(power[i] + (power[n - 1 - i] if i != n - 1 - i else 0)) % k for i in range(half)]
    reach = [set() for _ in range(half)] + [{0}]
    for i in range(half - 1, -1, -1):
        reach[i] = {(r + d * weight[i]) % k for r in reach[i + 1] for d in range(10)}
    digits, current = [], 0
    for i in range(half):
        for d in range(9, -1, -1):
            if -(current + d * weight[i]) % k in reach[i + 1]:
                digits.append(str(d))
                current = (current + d * weight[i]) % k
                break
    left = "".join(digits)
    return left + left[:n // 2][::-1]
