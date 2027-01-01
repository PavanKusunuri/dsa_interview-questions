# Count Items Matching a Rule

**Difficulty:** Easy · **Source:** [LeetCode 1773](https://leetcode.com/problems/count-items-matching-a-rule/)

## Problem

Each item is `[type, color, name]`. Count those whose chosen field equals a value.

## Example

```text
input:  [["phone", "blue", "pixel"], ["computer", "silver", "lenovo"], ["phone", "gold", "iphone"]], "color", "silver"
output: 1
```

## Approach

Map the field name to its column.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
