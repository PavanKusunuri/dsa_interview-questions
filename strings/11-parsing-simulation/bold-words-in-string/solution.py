def bold_words(words: list[str], s: str) -> str:
    bold = [False] * len(s)
    for word in words:
        start = s.find(word)
        while start >= 0:
            bold[start:start + len(word)] = [True] * len(word)
            start = s.find(word, start + 1)
    out = []
    for i, c in enumerate(s):
        if bold[i] and (i == 0 or not bold[i - 1]):
            out.append("<b>")
        out.append(c)
        if bold[i] and (i == len(s) - 1 or not bold[i + 1]):
            out.append("</b>")
    return "".join(out)
