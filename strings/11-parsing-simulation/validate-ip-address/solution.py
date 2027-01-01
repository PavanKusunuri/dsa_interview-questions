import re

def valid_ip_address(query: str) -> str:
    octet = r"(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)"
    if re.fullmatch(rf"({octet}\.){{3}}{octet}", query):
        return "IPv4"
    if re.fullmatch(r"([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}", query):
        return "IPv6"
    return "Neither"
