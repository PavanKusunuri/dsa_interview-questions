def are_sentences_similar_insert(sentence1: str, sentence2: str) -> bool:
    a, b = sorted((sentence1.split(), sentence2.split()), key=len)
    front = 0
    while front < len(a) and a[front] == b[front]:
        front += 1
    back = 0
    while back < len(a) - front and a[-1 - back] == b[-1 - back]:
        back += 1
    return front + back == len(a)
