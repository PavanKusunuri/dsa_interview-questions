# Lexicographically Maximum MEX Array

**Difficulty:** Hard · **Source:** [LeetCode 3948](https://leetcode.com/problems/lexicographically-maximum-mex-array/)

## Problem

Lexicographically largest list of MEX values from cutting off prefixes.

## Example

```text
input:  [0, 1, 0]
output: [2, 1]
```

## Approach

Take the **shortest prefix that reaches the MEX** of everything that remains.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
