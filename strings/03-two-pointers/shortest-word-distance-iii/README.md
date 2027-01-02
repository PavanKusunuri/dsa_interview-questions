# Shortest Word Distance III

**Difficulty:** Medium · **Source:** [LeetCode 245](https://leetcode.com/problems/shortest-word-distance-iii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

As before, but the two words may be the same, meaning two different occurrences.

## Example

```text
input:  ["practice", "makes", "perfect", "coding", "makes"], "makes", "coding"
output: 1
```

## Approach

Remember the previous index that matched either word. Pair it with the current one if the words differ or the two targets are equal.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
