# Shortest Impossible Sequence of Rolls

**Difficulty:** Hard · **Source:** [LeetCode 2350](https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/)

## Problem

Shortest dice sequence that does not appear as a subsequence.

## Example

```text
input:  [4, 2, 1, 2, 3, 3, 2, 4, 1], 4
output: 3
```

## Approach

Cut the rolls into pieces that **each contain all `k` faces**; the answer is the number of pieces plus one.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
