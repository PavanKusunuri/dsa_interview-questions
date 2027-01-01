# Stream of Characters

**Difficulty:** Hard · **Source:** [LeetCode 1032](https://leetcode.com/problems/stream-of-characters/)

## Problem

After each streamed letter, report whether **some suffix** of the stream is a dictionary word.

## Example

```text
operations: ["StreamChecker", "query", "query", "query", "query", "query", "query"]
arguments:  [[["cd", "f", "kl"]], ["a"], ["b"], ["c"], ["d"], ["e"], ["f"]]
results:    [null, false, false, false, true, false, true]
```

## Approach

Suffixes are read right to left, so store the words **reversed** in a trie. For each query, walk the history backwards through the trie and stop at a word end or a missing edge.

Aho-Corasick is the alternative with O(1) amortised queries.

## Complexity

- Time: O(L) per query
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
