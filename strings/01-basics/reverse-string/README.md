# Reverse String

**Difficulty:** Easy · **Source:** [LeetCode 344](https://leetcode.com/problems/reverse-string/)

## Problem

Reverse an array of characters **in place**, using O(1) extra memory.

## Example

```text
input:      ["h", "e", "l", "l", "o"]
after call: ["o", "l", "l", "e", "h"]
```

## Approach

Swap the first and last characters, then move both pointers inward until they meet.

Interview note: `s[::-1]` and `s.reverse()` are usually off limits here, because the swap loop is what is being tested.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
