# Top K Frequent Words

**Difficulty:** Medium · **Source:** [LeetCode 692](https://leetcode.com/problems/top-k-frequent-words/)

## Problem

Return the `k` most frequent words, ordered by frequency and then alphabetically.

## Example

```text
input:  ["i", "love", "leetcode", "i", "love", "coding"], 2
output: ["i", "love"]
```

## Approach

Count, then order by `(-count, word)`.

**Follow-up O(n log k):** keep a min-heap of size `k`. Python's `heapq.nsmallest` does this; JavaScript has no built-in heap, so sorting is the usual answer there.

## Complexity

- Time: O(n log k) in Python, O(n log n) in JavaScript
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
