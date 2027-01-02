# Cheapest Conversion with Wildcard Rules

**Difficulty:** Hard · **Source:** [LeetCode 3995](https://leetcode.com/problems/minimum-cost-to-convert-string-iii/)

## Problem

Rules replace a block matching a pattern (with `*` wildcards) by a fixed string of the same length, at a cost plus 1 per wildcard. No position may be rewritten twice. Find the cheapest way to turn `source` into `target`.

## Example

```text
input:  "hello", "world", [["he", "wo"], ["llo", "rld"]], [3, 4]
output: 7
```

## Approach

Used blocks never overlap, so each one sees the original letters: a plain **prefix DP**. Either the letter already matches, or a rule ends here. Compare the replacement with `target` first, since that rejects most rules at once.

## Complexity

- Time: O(n * rules * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
