# Shortest Word Distance

**Difficulty:** Easy · **Source:** [LeetCode 243](https://leetcode.com/problems/shortest-word-distance/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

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
