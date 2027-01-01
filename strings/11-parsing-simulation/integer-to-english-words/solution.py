def number_to_words(num: int) -> str:
    ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
            "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
            "Seventeen", "Eighteen", "Nineteen"]
    tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]

    def words(n: int) -> list[str]:
        if n >= 100:
            return [ones[n // 100], "Hundred"] + words(n % 100)
        if n >= 20:
            return [tens[n // 10]] + words(n % 10)
        return [ones[n]] if n else []

    result = []
    for value, name in ((10**9, "Billion"), (10**6, "Million"), (1000, "Thousand"), (1, "")):
        group, num = divmod(num, value)
        if group:
            result += words(group) + ([name] if name else [])
    return " ".join(result) or "Zero"
