# Maximum Number of Items From Sale II

**Difficulty:** Medium · **Source:** [LeetCode 3947](https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/)

## Problem

Most items when each purchased copy can bring one different free item.

## Example

```text
input:  [[1, 6], [2, 4], [3, 5]], 19
output: 5
```

## Approach

Copies that **count double** are worth it while cheaper than two of the cheapest item.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
