def add_bold_tag(s: str, words: list[str]) -> str:
    bold = [False] * len(s)
    end = 0
    for i in range(len(s)):
        for word in words:
            if s.startswith(word, i):
                end = max(end, i + len(word))
        bold[i] = i < end
    result = []
    for i, c in enumerate(s):
        if bold[i] and (i == 0 or not bold[i - 1]):
            result.append("<b>")
        result.append(c)
        if bold[i] and (i == len(s) - 1 or not bold[i + 1]):
            result.append("</b>")
    return "".join(result)
