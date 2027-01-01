def reorder_spaces(text: str) -> str:
    words, spaces = text.split(), text.count(" ")
    gap = spaces // (len(words) - 1) if len(words) > 1 else 0
    body = (" " * gap).join(words)
    return body + " " * (len(text) - len(body))
