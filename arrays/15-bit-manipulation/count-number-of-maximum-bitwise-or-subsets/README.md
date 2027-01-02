# Count Number of Maximum Bitwise-OR Subsets

**Difficulty:** Medium · **Source:** [LeetCode 2044](https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/)

## Problem

Count subsets whose OR is as large as possible.

## Example

```text
input:  [3, 1]
output: 2
```

## Approach

Keep a **count of subsets per OR value** while adding elements.

## Complexity

- Time: O(n * distinct ORs)
- Space: O(distinct ORs)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
