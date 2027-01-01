def capitalize_title(title: str) -> str:
    return " ".join(w.lower() if len(w) <= 2 else w.capitalize() for w in title.split())
