def defang_i_paddr(address: str) -> str:
    return address.replace(".", "[.]")
