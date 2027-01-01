from collections import Counter

def largest_palindromic(num: str) -> str:
    count = Counter(num)
    half = "".join(d * (count[d] // 2) for d in "9876543210").lstrip("0")
    middle = next((d for d in "9876543210" if count[d] % 2), "")
    return half + middle + half[::-1] or "0"
