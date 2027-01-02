# Sum of Decoded Numbers

**Difficulty:** Medium · **Source:** [LeetCode 4039](https://leetcode.com/problems/sum-of-decoded-numbers/)

## Problem

Sum of powers decoded from packed integers.

## Example

```text
input:  [231]
output: 8
```

## Approach

**Split the digits** by the stored width and use fast modular power.

## Complexity

- Time: O(n log V)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
