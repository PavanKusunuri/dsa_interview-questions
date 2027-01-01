def merge_alternately(word1: str, word2: str) -> str:
    result = []
    for i in range(max(len(word1), len(word2))):
        result.append(word1[i:i + 1])
        result.append(word2[i:i + 1])
    return "".join(result)
