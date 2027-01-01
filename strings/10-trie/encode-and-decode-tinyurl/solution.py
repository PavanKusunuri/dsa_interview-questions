import string

class TinyUrl:
    ALPHABET = string.digits + string.ascii_letters
    PREFIX = "http://tinyurl.com/"

    def __init__(self):
        self.code_of = {}
        self.url_of = {}

    def encode(self, long_url: str) -> str:
        if long_url not in self.code_of:
            number, code = len(self.url_of) + 1, ""
            while number:
                number, digit = divmod(number, 62)
                code = self.ALPHABET[digit] + code
            self.code_of[long_url] = code
            self.url_of[code] = long_url
        return self.PREFIX + self.code_of[long_url]

    def decode(self, short_url: str) -> str:
        return self.url_of[short_url.removeprefix(self.PREFIX)]
