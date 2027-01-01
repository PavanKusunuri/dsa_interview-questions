class BrowserHistory:
    def __init__(self, homepage: str):
        self.pages, self.current = [homepage], 0

    def visit(self, url: str) -> None:
        del self.pages[self.current + 1:]
        self.pages.append(url)
        self.current += 1

    def back(self, steps: int) -> str:
        self.current = max(0, self.current - steps)
        return self.pages[self.current]

    def forward(self, steps: int) -> str:
        self.current = min(len(self.pages) - 1, self.current + steps)
        return self.pages[self.current]
