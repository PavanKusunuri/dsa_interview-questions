# Smallest String Starting From Leaf

**Difficulty:** Medium · **Source:** [LeetCode 988](https://leetcode.com/problems/smallest-string-starting-from-leaf/)

## Problem

Node values 0-25 are letters. Return the smallest string read from a leaf up to the root.

## Example

```text
input:  [0, 1, 2, 3, 4, 3, 4]
output: "dba"
```

## Approach

Comparing full leaf-to-root strings is required: a greedy choice at the top can be wrong. Build each string by **prepending** while walking down, and keep the minimum at leaves.

## Complexity

- Time: O(n * h)
- Space: O(n * h)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
