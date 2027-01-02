# Count Ways to Choose Coprime Integers from Rows

**Difficulty:** Hard · **Source:** [LeetCode 3725](https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/)

## Problem

Count one-per-row selections whose overall GCD is 1.

## Example

```text
input:  [[1, 2], [3, 4]]
output: 3
```

## Approach

DP over rows on the **current GCD**, which has only 150 possible values.

## Complexity

- Time: O(m V n)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
