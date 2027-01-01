# Make Bit Strings Equal with OR and XOR

**Difficulty:** Medium · **Source:** [LeetCode 2546](https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/)

## Problem

Choose `i != j` and set `s[i] = s[i] | s[j]`, `s[j] = s[i] ^ s[j]` at once. Can `s` become `target`?

## Example

```text
input:  "1010", "0110"
output: true
```

## Approach

One `1` can create or remove others but the last `1` can never vanish. So both must contain a `1`, or neither.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
