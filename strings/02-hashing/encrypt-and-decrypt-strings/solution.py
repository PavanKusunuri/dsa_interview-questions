from collections import Counter

class Encrypter:
    def __init__(self, keys: list[str], values: list[str], dictionary: list[str]):
        self.table = dict(zip(keys, values))
        self.counts = Counter(self.encrypt(word) for word in dictionary)

    def encrypt(self, word1: str) -> str:
        if any(c not in self.table for c in word1):
            return ""
        return "".join(self.table[c] for c in word1)

    def decrypt(self, word2: str) -> int:
        return self.counts[word2] if word2 else 0
