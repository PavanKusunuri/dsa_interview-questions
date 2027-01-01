def find_words(words: list[str]) -> list[str]:
    rows = [set("qwertyuiop"), set("asdfghjkl"), set("zxcvbnm")]
    return [w for w in words if any(set(w.lower()) <= row for row in rows)]
