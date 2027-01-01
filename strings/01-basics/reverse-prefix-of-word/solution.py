def reverse_prefix(word: str, ch: str) -> str:
    end = word.find(ch) + 1
    return word[:end][::-1] + word[end:]
