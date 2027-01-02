# Construct Uniform Parity Array II

**Difficulty:** Medium · **Source:** [LeetCode 3876](https://leetcode.com/problems/construct-uniform-parity-array-ii/)

## Problem

Same, but the difference must stay positive.

## Example

```text
input:  [1, 4, 7]
output: true
```

## Approach

Evens can only change using a **smaller odd value**, so the smallest element decides.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
