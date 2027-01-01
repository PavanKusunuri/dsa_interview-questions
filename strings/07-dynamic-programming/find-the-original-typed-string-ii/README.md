# Original Typed String II

**Difficulty:** Hard · **Source:** [LeetCode 3333](https://leetcode.com/problems/find-the-original-typed-string-ii/)

## Problem

Any run may have been stretched, and the original has at least `k` characters. Count originals, modulo 1e9+7.

## Example

```text
input:  "aabbccdd", 7
output: 5
```

## Approach

All choices are the product of run lengths. Subtract those **shorter than `k`**, counted by a DP over runs with prefix sums; it is only needed when there are fewer than `k` runs.

## Complexity

- Time: O(n + k^2)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
