import re

def spellchecker(wordlist: list[str], queries: list[str]) -> list[str]:
    def mask(word: str) -> str:
        return re.sub("[aeiou]", "*", word.lower())

    exact, lower, masked = set(wordlist), {}, {}
    for word in wordlist:
        lower.setdefault(word.lower(), word)
        masked.setdefault(mask(word), word)
    return [q if q in exact else lower.get(q.lower()) or masked.get(mask(q), "") for q in queries]
