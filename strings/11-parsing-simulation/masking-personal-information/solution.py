import re

def mask_pii(s: str) -> str:
    if "@" in s:
        name, domain = s.lower().split("@")
        return f"{name[0]}*****{name[-1]}@{domain}"
    digits = re.sub(r"\D", "", s)
    local = f"***-***-{digits[-4:]}"
    country = len(digits) - 10
    return f"+{'*' * country}-{local}" if country else local
