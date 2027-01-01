def maximum_binary_string(binary: str) -> str:
    first = binary.find("0")
    if first < 0:
        return binary
    position = first + binary.count("0") - 1
    return "1" * position + "0" + "1" * (len(binary) - position - 1)
