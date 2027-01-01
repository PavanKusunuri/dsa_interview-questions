def sentences_from_lists(lists: list[list[str]]) -> list[str]:
    result = [""]
    for choices in lists:
        result = [f"{head} {word}".lstrip() for head in result for word in choices]
    return result
