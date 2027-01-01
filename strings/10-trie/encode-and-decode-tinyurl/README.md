# Encode and Decode TinyURL

**Difficulty:** Medium · **Source:** [LeetCode 535](https://leetcode.com/problems/encode-and-decode-tinyurl/)

## Problem

Design a URL shortener with `encode` and `decode`.

## Example

```text
operations: ["TinyUrl", "encode", "encode", "encode", "decode"]
arguments:  [[], ["https://a.com/x"], ["https://b.com/y"], ["https://a.com/x"], ["http://tinyurl.com/2"]]
results:    [null, "http://tinyurl.com/1", "http://tinyurl.com/2", "http://tinyurl.com/1", "https://b.com/y"]
```

## Approach

Give each new URL the next integer id, written in **base 62** for a short code, and keep both maps so a URL always gets the same code.

Interview discussion: counters versus random codes, collisions, and distributed id generation.

## Complexity

- Time: O(L)
- Space: O(number of URLs)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
