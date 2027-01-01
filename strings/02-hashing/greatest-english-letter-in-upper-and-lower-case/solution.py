from string import ascii_uppercase

def greatest_letter(s: str) -> str:
    seen = set(s)
    return next((c for c in reversed(ascii_uppercase) if c in seen and c.lower() in seen), "")
