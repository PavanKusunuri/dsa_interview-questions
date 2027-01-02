# Find Minimum Cost to Remove Array Elements

**Difficulty:** Medium · **Source:** [LeetCode 3469](https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/)

## Problem

Cheapest way to clear an array removing two of the first three each time.

## Example

```text
input:  [6, 2, 8, 4]
output: 12
```

## Approach

After each step one **leftover element** remains: DP over (next index, leftover index).

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
