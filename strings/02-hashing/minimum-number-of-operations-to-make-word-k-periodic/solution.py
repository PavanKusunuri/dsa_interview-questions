from collections import Counter

def minimum_operations_k_periodic(word: str, k: int) -> int:
    blocks = Counter(word[i:i + k] for i in range(0, len(word), k))
    return len(word) // k - max(blocks.values())
