def kth_lucky_number(k: int) -> str:
    return format(k + 1, "b")[1:].replace("0", "4").replace("1", "7")
