# Which Prefixes are Divisible by M

**Difficulty:** Medium · **Source:** [LeetCode 2575](https://leetcode.com/problems/find-the-divisibility-array-of-a-string/)

## Problem

For each prefix of a digit string, output 1 if its number is divisible by `m`.

## Example

```text
input:  "998244353", 3
output: [1, 1, 0, 0, 0, 1, 1, 0, 0]
```

## Approach

Keep only the **remainder** while reading digits.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
