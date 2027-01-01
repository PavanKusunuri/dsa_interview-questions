import re

def entity_parser(text: str) -> str:
    table = {"quot": '"', "apos": "'", "amp": "&", "gt": ">", "lt": "<", "frasl": "/"}
    return re.sub(r"&(quot|apos|amp|gt|lt|frasl);", lambda m: table[m[1]], text)
