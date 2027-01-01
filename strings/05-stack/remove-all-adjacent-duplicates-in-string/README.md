# Remove All Adjacent Duplicates

**Difficulty:** Easy · **Source:** [LeetCode 1047](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/)

## Problem

Repeatedly delete pairs of equal adjacent letters until none remain.

## Example

```text
input:  "abbaca"
output: "ca"
```

## Approach

Use the output as a stack: if the next character equals the top, pop; otherwise push.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
