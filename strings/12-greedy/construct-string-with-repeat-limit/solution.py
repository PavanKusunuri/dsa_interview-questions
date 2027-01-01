from collections import Counter

def repeat_limited_string(s: str, repeat_limit: int) -> str:
    stock = sorted(Counter(s).items(), reverse=True)
    count = [v for _, v in stock]
    result, j = [], 1
    for i, (letter, _) in enumerate(stock):
        while count[i]:
            use = min(count[i], repeat_limit)
            result.append(letter * use)
            count[i] -= use
            if not count[i]:
                break
            j = max(j, i + 1)
            while j < len(stock) and not count[j]:
                j += 1
            if j == len(stock):
                return "".join(result)
            result.append(stock[j][0])
            count[j] -= 1
    return "".join(result)
