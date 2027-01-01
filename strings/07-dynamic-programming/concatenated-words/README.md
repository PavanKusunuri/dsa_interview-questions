# Concatenated Words

**Difficulty:** Hard · **Source:** [LeetCode 472](https://leetcode.com/problems/concatenated-words/)

## Problem

Find the words made entirely of at least two shorter words from the same list.

## Example

```text
input:  ["cat", "cats", "catsdogcats", "dog", "dogcatsdog", "hippopotamuses", "rat", "ratcatdogcat"]
output: ["catsdogcats", "dogcatsdog", "ratcatdogcat"]
```

## Approach

Run Word Break on each word using the dictionary, forbidding the word from matching itself as a whole.

## Complexity

- Time: O(n * L^3)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
