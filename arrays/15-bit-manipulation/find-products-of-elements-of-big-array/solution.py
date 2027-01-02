def find_products_of_elements(queries: list[list[int]]) -> list[int]:
    def exponents(k):
        number = ones = position_sum = total = 0
        for b in range(50, -1, -1):
            half = 1 << b >> 1
            count = (ones << b) + b * half
            if count <= k:
                k -= count
                total += (position_sum << b) + b * (b - 1) // 2 * half
                number |= 1 << b
                ones += 1
                position_sum += b
        for _ in range(k):
            low = number & -number
            total += low.bit_length() - 1
            number -= low
        return total

    return [pow(2, exponents(to + 1) - exponents(start), mod) for start, to, mod in queries]
