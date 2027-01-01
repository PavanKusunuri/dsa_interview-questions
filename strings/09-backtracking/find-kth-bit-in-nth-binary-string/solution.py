def find_kth_bit(n: int, k: int) -> str:
    if n == 1:
        return "0"
    middle = 1 << (n - 1)
    if k == middle:
        return "1"
    if k < middle:
        return find_kth_bit(n - 1, k)
    return "1" if find_kth_bit(n - 1, 2 * middle - k) == "0" else "0"
