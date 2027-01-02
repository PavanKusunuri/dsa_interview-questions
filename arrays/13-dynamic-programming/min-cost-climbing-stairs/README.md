# Min Cost Climbing Stairs

**Difficulty:** Easy · **Source:** [LeetCode 746](https://leetcode.com/problems/min-cost-climbing-stairs/)

## Problem

Cheapest way past the top of the stairs, paying each step you stand on.

## Example

```text
input:  [10, 15, 20]
output: 15
```

## Approach

Cost to reach a step is the cheaper of coming from **one or two below**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
