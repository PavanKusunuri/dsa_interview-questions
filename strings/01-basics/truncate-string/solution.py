def truncate(s: str, limit: int) -> str:
    return s if len(s) <= limit else s[:limit - 3] + "..."
