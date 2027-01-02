# Crawl One Host

**Difficulty:** Medium · **Source:** [LeetCode 1236](https://leetcode.com/problems/web-crawler/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Starting from a URL, visit every page reachable by links that has the **same hostname**. The link structure is given as a list of edges.

## Example

```text
input:  ["http://news.yahoo.com", "http://news.yahoo.com/news", "http://news.yahoo.com/news/topics/", "http://news.google.com", "http://news.yahoo.com/us"], [[2, 0], [2, 1], [3, 2], [3, 1], [0, 4]], "http://news.yahoo.com/news/topics/"
output: ["http://news.yahoo.com", "http://news.yahoo.com/news", "http://news.yahoo.com/news/topics/", "http://news.yahoo.com/us"]
```

## Approach

A BFS or DFS that only follows links whose host matches.

## Complexity

- Time: O(pages + links)
- Space: O(pages + links)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
