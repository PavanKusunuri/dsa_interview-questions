def is_valid_serialization(preorder: str) -> bool:
    slots = 1
    for token in preorder.split(","):
        if slots == 0:
            return False
        slots += -1 if token == "#" else 1
    return slots == 0
