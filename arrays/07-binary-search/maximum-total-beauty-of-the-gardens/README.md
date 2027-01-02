# Maximum Total Beauty of the Gardens

**Difficulty:** Hard · **Source:** [LeetCode 2234](https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/)

## Problem

Plant a limited number of flowers to maximise full gardens and the worst unfinished one.

## Example

```text
input:  [1, 3, 1, 1], 7, 6, 12, 1
output: 14
```

## Approach

Try every number of completed gardens (the largest ones); **binary search** how many of the smallest can be levelled with what is left.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
