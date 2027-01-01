# Split Parentheses to Halve the Depth

**Difficulty:** Medium · **Source:** [LeetCode 1111](https://leetcode.com/problems/maximum-nesting-depth-of-two-valid-parentheses-strings/)

## Problem

Label each bracket 0 or 1 so both groups are valid and the deeper of the two is as shallow as possible.

## Example

```text
input:  "(()())"
output: [1, 0, 0, 0, 0, 1]
```

## Approach

Give brackets to the groups by the **parity of their depth**; each group gets every other level.

## Complexity

- Time: O(n)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
