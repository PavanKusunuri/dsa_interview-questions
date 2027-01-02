from collections import defaultdict

def crawl(urls: list[str], edges: list[list[int]], start_url: str) -> list[str]:
    links = defaultdict(list)
    for a, b in edges:
        links[urls[a]].append(urls[b])

    def host(url: str) -> str:
        return url.split("/")[2]

    seen, stack = {start_url}, [start_url]
    while stack:
        for url in links[stack.pop()]:
            if url not in seen and host(url) == host(start_url):
                seen.add(url)
                stack.append(url)
    return list(seen)
