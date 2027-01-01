# Valid Parenthesis String

**Difficulty:** Medium · **Source:** [LeetCode 678](https://leetcode.com/problems/valid-parenthesis-string/)

## Problem

`*` can be `(`, `)` or empty. Can the string be valid?

## Example

```text
input:  "()"
output: true
```

## Approach

Track the **range** `[low, high]` of possible open-bracket counts.
- `(` raises both, `)` lowers both, `*` widens the range.
- If `high < 0`, too many `)`. Clamp `low` at 0.
- Valid if 0 is reachable at the end.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
