# Find All Good Strings

**Difficulty:** Hard · **Source:** [LeetCode 1397](https://leetcode.com/problems/find-all-good-strings/)

## Problem

Count strings of length `n` between `s1` and `s2` that do not contain `evil`, modulo 1e9+7.

## Example

```text
input:  2, "aa", "da", "b"
output: 51
```

## Approach

**Digit DP** with a KMP state: track how much of `evil` is matched, and whether the prefix still touches the lower or upper bound.

## Complexity

- Time: O(n * m * 26)
- Space: O(n * m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
