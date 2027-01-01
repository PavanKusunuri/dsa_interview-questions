def is_prefix_string(s: str, words: list[str]) -> bool:
    built = ""
    for word in words:
        built += word
        if len(built) >= len(s):
            break
    return built == s
