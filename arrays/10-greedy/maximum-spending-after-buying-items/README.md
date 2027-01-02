# Maximum Spending After Buying Items

**Difficulty:** Hard · **Source:** [LeetCode 2931](https://leetcode.com/problems/maximum-spending-after-buying-items/)

## Problem

Most money spent buying every item, price times day number.

## Example

```text
input:  [[8, 5, 2], [6, 4, 1], [9, 7, 3]]
output: 285
```

## Approach

Rows are sorted, so items can be bought in **globally ascending order**.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
