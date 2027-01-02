from math import gcd, lcm

def replace_non_coprimes(nums: list[int]) -> list[int]:
    stack = []
    for x in nums:
        while stack and gcd(stack[-1], x) > 1:
            x = lcm(stack.pop(), x)
        stack.append(x)
    return stack
