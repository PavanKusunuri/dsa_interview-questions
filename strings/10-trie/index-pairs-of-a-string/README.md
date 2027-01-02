# Index Pairs of a String

**Difficulty:** Easy · **Source:** [LeetCode 1065](https://leetcode.com/problems/index-pairs-of-a-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return every `[start, end]` (inclusive) where `text[start..end]` is one of the words, sorted.

## Example

```text
input:  "thestoryofleetcodeandme", ["story", "fleet", "leetcode"]
output: [[3, 7], [9, 13], [10, 17]]
```

## Approach

From each start, walk a trie of the words and record a pair whenever a word ends.

## Complexity

- Time: O(n * L)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
