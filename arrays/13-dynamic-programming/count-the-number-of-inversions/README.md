# Count the Number of Inversions

**Difficulty:** Hard · **Source:** [LeetCode 3193](https://leetcode.com/problems/count-the-number-of-inversions/)

## Problem

Count permutations whose prefixes have the required inversion counts.

## Example

```text
input:  3, [[2, 2], [0, 0]]
output: 2
```

## Approach

Insert elements one at a time; **DP over the inversion count** with a sliding window, zeroing rows that break a requirement.

## Complexity

- Time: O(n * C)
- Space: O(C)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
