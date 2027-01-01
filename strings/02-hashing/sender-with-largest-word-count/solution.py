from collections import Counter

def largest_word_count(messages: list[str], senders: list[str]) -> str:
    total = Counter()
    for message, sender in zip(messages, senders):
        total[sender] += len(message.split())
    return max(total, key=lambda name: (total[name], name))
