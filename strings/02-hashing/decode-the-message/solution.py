from string import ascii_lowercase

def decode_message(key: str, message: str) -> str:
    order = dict.fromkeys(key.replace(" ", ""))
    table = dict(zip(order, ascii_lowercase))
    return "".join(table.get(c, c) for c in message)
