import re

def thousand_separator(n: int) -> str:
    return re.sub(r"\B(?=(\d{3})+$)", ".", str(n))
