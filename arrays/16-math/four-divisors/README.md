# Four Divisors

**Difficulty:** Medium · **Source:** [LeetCode 1390](https://leetcode.com/problems/four-divisors/)

## Problem

Sum the divisors of the numbers that have exactly four divisors.

## Example

```text
input:  [21, 4, 7]
output: 32
```

## Approach

**Trial divide up to the square root**, stopping once there are too many divisors.

## Complexity

- Time: O(n sqrt(max))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
