def answer_string(word: str, num_friends: int) -> str:
    if num_friends == 1:
        return word
    size = len(word) - num_friends + 1
    return max(word[i:i + size] for i in range(len(word)))
