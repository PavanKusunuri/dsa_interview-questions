def convert_number(s: str) -> str:
    words = "zero one two three four five six seven eight nine".split()
    out, i = [], 0
    while i < len(s):
        for digit, word in enumerate(words):
            if s.startswith(word, i):
                out.append(str(digit))
                i += len(word)
                break
        else:
            i += 1
    return "".join(out)
