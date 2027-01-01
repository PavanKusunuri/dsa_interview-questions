import re

def is_valid_code(code: str) -> bool:
    stack, i = [], 0
    while i < len(code):
        if i > 0 and not stack:
            return False
        if code.startswith("<![CDATA[", i):
            end = code.find("]]>", i + 9)
            if end < 0 or not stack:
                return False
            i = end + 3
        elif code.startswith("</", i):
            match = re.compile(r"</([A-Z]{1,9})>").match(code, i)
            if not match or not stack or stack.pop() != match.group(1):
                return False
            i = match.end()
        elif code.startswith("<", i):
            match = re.compile(r"<([A-Z]{1,9})>").match(code, i)
            if not match:
                return False
            stack.append(match.group(1))
            i = match.end()
        else:
            if not stack:
                return False
            i += 1
    return bool(code) and not stack
