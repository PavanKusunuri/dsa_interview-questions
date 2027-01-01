# Decode Ways II

**Difficulty:** Hard · **Source:** [LeetCode 639](https://leetcode.com/problems/decode-ways-ii/)

## Problem

As Decode Ways, but `*` stands for any digit `1`-`9`. Answer modulo 1e9+7.

## Example

```text
input:  "*"
output: 9
```

## Approach

Same two-term recurrence; each term is multiplied by the **number of valid choices**:
- one character: `*` has 9, `0` has 0, others 1
- two characters: count the pairs in `10`..`26` that fit the pattern

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
