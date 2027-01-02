# Elevator Requests II

**Difficulty:** Hard · **Source:** [LeetCode 4023](https://leetcode.com/problems/elevator-requests-ii/)

## Problem

Smallest total waiting time when all floors are requested at once.

## Example

```text
input:  6, 4, [1, 5]
output: 6
```

## Approach

Served floors always form an interval: **interval DP**, charging each move to the requests still waiting.

## Complexity

- Time: O(m^2)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
