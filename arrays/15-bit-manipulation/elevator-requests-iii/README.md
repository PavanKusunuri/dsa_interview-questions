# Elevator Requests III

**Difficulty:** Hard · **Source:** [LeetCode 4027](https://leetcode.com/problems/elevator-requests-iii/)

## Problem

Earliest time to serve timed floor requests.

## Example

```text
input:  9, 0, [[0, 8], [6, 5]]
output: 9
```

## Approach

**Bitmask DP** over (served set, last floor), waiting when a request has not arrived.

## Complexity

- Time: O(2^m m^2)
- Space: O(2^m m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
