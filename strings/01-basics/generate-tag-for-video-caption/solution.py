def generate_tag(caption: str) -> str:
    words = ["".join(c for c in w if c.isalpha()).lower() for w in caption.split()]
    words = [w for w in words if w]
    return ("#" + "".join(words[:1] + [w.capitalize() for w in words[1:]]))[:100]
