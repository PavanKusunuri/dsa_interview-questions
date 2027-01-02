# Maximum Capacity Within Budget

**Difficulty:** Medium · **Source:** [LeetCode 3814](https://leetcode.com/problems/maximum-capacity-within-budget/)

## Problem

Best capacity of at most two machines within a strict budget.

## Example

```text
input:  [4, 8, 5, 3], [1, 5, 2, 7], 8
output: 8
```

## Approach

Sort by cost and keep a **prefix maximum** to pair each machine with a cheaper one.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
