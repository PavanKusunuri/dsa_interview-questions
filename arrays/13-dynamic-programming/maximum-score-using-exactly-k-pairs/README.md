# Maximum Score Using Exactly K Pairs

**Difficulty:** Hard · **Source:** [LeetCode 3836](https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/)

## Problem

Best total product over `k` order-preserving pairs from two arrays.

## Example

```text
input:  [1, 3, 2], [4, 5, 1], 2
output: 22
```

## Approach

DP over both prefixes, **one layer per pair** taken.

## Complexity

- Time: O(nmk)
- Space: O(nm)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
