def truncate_sentence(s: str, k: int) -> str:
    return " ".join(s.split(" ")[:k])
