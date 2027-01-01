def longest_diverse_string(a: int, b: int, c: int) -> str:
    left = {"a": a, "b": b, "c": c}
    result = ""
    while True:
        for letter in sorted(left, key=lambda x: (-left[x], x)):
            if left[letter] and result[-2:] != letter * 2:
                result += letter
                left[letter] -= 1
                break
        else:
            return result
