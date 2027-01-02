# Maximum Number of Achievable Transfer Requests

**Difficulty:** Hard · **Source:** [LeetCode 1601](https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/)

## Problem

Most transfer requests that leave every building's headcount unchanged.

## Example

```text
input:  5, [[0, 1], [1, 0], [0, 1], [1, 2], [2, 0], [3, 4]]
output: 5
```

## Approach

Only 16 requests, so **try subsets from largest down** and check that every balance is zero.

## Complexity

- Time: O(2^r * r)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
