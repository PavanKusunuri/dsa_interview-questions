def stringify(value) -> str:
    escapes = {'"': '\\"', "\\": "\\\\", "\n": "\\n", "\r": "\\r", "\t": "\\t",
               "\b": "\\b", "\f": "\\f"}

    def quote(text: str) -> str:
        return '"' + "".join(escapes.get(c) or (f"\\u{ord(c):04x}" if c < " " else c)
                             for c in text) + '"'

    if value is None:
        return "null"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, str):
        return quote(value)
    if isinstance(value, (int, float)):
        return str(int(value)) if float(value).is_integer() else repr(value)
    if isinstance(value, list):
        return "[" + ",".join(stringify(v) for v in value) + "]"
    return "{" + ",".join(f"{quote(k)}:{stringify(v)}" for k, v in value.items()) + "}"
