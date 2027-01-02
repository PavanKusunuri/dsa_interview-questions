def construct_distanced_sequence(n: int) -> list[int]:
    result = [0] * (2 * n - 1)
    used = set()

    def fill(i):
        if i == len(result):
            return True
        if result[i]:
            return fill(i + 1)
        for v in range(n, 0, -1):
            j = i + v if v > 1 else i
            if v in used or j >= len(result) or result[j]:
                continue
            result[i] = result[j] = v
            used.add(v)
            if fill(i + 1):
                return True
            result[i] = result[j] = 0
            used.remove(v)
        return False

    fill(0)
    return result
