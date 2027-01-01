# Deletions to Alternate, with Updates

**Difficulty:** Hard · **Source:** [LeetCode 3777](https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/)

## Problem

Query `[1, j]` flips position `j`; query `[2, l, r]` asks how many deletions make `s[l..r]` alternate.

## Example

```text
input:  "ABA", [[2, 1, 2], [1, 1], [2, 0, 2]]
output: [0, 2]
```

## Approach

That is the number of **equal neighbour pairs** in the range. Maintain them in a Fenwick tree; a flip changes only two pairs.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
