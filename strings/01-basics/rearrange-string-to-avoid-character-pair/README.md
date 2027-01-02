# Put One Letter before Another

**Difficulty:** Easy · **Source:** [LeetCode 3992](https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/)

## Problem

Reorder `s` so that every `y` comes before every `x`. Any valid order is accepted.

## Example

```text
input:  "aabc", "a", "c"
output: "bcaa"   (other answers are also valid)
```

## Approach

Sort into three groups: all `y` first, other letters, all `x` last.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
