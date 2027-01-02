def add_negabinary(arr1: list[int], arr2: list[int]) -> list[int]:
    a, b = list(arr1), list(arr2)
    result, carry = [], 0
    while a or b or carry:
        carry += (a.pop() if a else 0) + (b.pop() if b else 0)
        result.append(carry & 1)
        carry = -(carry >> 1)
    while len(result) > 1 and not result[-1]:
        result.pop()
    return result[::-1]
