def report_spam(message: list[str], banned_words: list[str]) -> bool:
    banned = set(banned_words)
    return sum(w in banned for w in message) >= 2
