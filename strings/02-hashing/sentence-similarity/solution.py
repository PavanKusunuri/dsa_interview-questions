def are_sentences_similar(sentence1: list[str], sentence2: list[str], similar_pairs: list[list[str]]) -> bool:
    if len(sentence1) != len(sentence2):
        return False
    known = {(a, b) for x, y in similar_pairs for a, b in ((x, y), (y, x))}
    return all(a == b or (a, b) in known for a, b in zip(sentence1, sentence2))
