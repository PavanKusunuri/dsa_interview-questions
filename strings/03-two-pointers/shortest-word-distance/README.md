# Shortest Word Distance

**Difficulty:** Easy · **Source:** [LeetCode 243](https://leetcode.com/problems/shortest-word-distance/)

## Problem

Find the smallest index gap between two different words in a list.

## Example

```text
input:  ["practice", "makes", "perfect", "coding", "makes"], "coding", "practice"
output: 3
```

## Approach

One pass remembering the latest position of each word.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
