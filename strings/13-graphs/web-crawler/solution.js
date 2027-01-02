function crawl(urls, edges, startUrl) {
  const links = new Map();
  for (const [a, b] of edges) {
    if (!links.has(urls[a])) links.set(urls[a], []);
    links.get(urls[a]).push(urls[b]);
  }
  const host = (url) => url.split('/')[2];
  const seen = new Set([startUrl]);
  const stack = [startUrl];
  while (stack.length) {
    for (const url of links.get(stack.pop()) ?? []) {
      if (!seen.has(url) && host(url) === host(startUrl)) {
        seen.add(url);
        stack.push(url);
      }
    }
  }
  return [...seen];
}

module.exports = { crawl };
