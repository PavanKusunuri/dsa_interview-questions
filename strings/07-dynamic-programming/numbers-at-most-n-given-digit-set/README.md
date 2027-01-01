# Numbers at Most N from a Digit Set

**Difficulty:** Hard · **Source:** [LeetCode 902](https://leetcode.com/problems/numbers-at-most-n-given-digit-set/)

## Problem

Count positive integers no larger than `n` that use only the given digits.

## Example

```text
input:  ["1", "3", "5", "7"], 100
output: 20
```

## Approach

All shorter lengths count fully. For the same length, walk `n` digit by digit: any smaller digit frees the rest; continue only if `n`'s digit is available.

## Complexity

- Time: O(len(n) * d)
- Space: O(len(n))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
