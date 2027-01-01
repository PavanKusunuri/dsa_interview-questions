# Remove All Adjacent Duplicates II

**Difficulty:** Medium · **Source:** [LeetCode 1209](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/)

## Problem

Repeatedly delete `k` equal adjacent letters until no such group remains.

## Example

```text
input:  "abcd", 2
output: "abcd"
```

## Approach

Stack of `[character, run_length]`. Increase the run when the character matches the top; pop when the run reaches `k`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
