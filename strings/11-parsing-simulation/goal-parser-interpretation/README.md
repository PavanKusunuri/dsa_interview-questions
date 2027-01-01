# Goal Parser Interpretation

**Difficulty:** Easy · **Source:** [LeetCode 1678](https://leetcode.com/problems/goal-parser-interpretation/)

## Problem

Replace `()` with `o` and `(al)` with `al`.

## Example

```text
input:  "G()(al)"
output: "Goal"
```

## Approach

Two replacements are enough, since the tokens cannot overlap.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
