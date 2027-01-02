from collections import Counter

def sort_features(features: list[str], responses: list[str]) -> list[str]:
    count = Counter(word for response in responses for word in set(response.split()))
    return sorted(features, key=lambda f: -count[f])
