from math import factorial

def get_permutation(n: int, k: int) -> str:
    digits = [str(i) for i in range(1, n + 1)]
    k -= 1
    result = []
    for size in range(n - 1, -1, -1):
        index, k = divmod(k, factorial(size))
        result.append(digits.pop(index))
    return "".join(result)
