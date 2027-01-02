# Total Hamming Distance

**Difficulty:** Medium · **Source:** [LeetCode 477](https://leetcode.com/problems/total-hamming-distance/)

## Problem

Sum of Hamming distances over all pairs.

## Example

```text
input:  [4, 14, 2]
output: 6
```

## Approach

Handle one bit at a time: it contributes **ones times zeros** pairs.

## Complexity

- Time: O(32 n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
