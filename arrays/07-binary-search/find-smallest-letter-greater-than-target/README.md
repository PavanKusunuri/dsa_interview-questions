# Find Smallest Letter Greater Than Target

**Difficulty:** Easy · **Source:** [LeetCode 744](https://leetcode.com/problems/find-smallest-letter-greater-than-target/)

## Problem

Smallest letter strictly greater than the target, wrapping around.

## Example

```text
input:  ["c", "f", "j"], "a"
output: "c"
```

## Approach

**Upper bound** by binary search, taken modulo the length.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
