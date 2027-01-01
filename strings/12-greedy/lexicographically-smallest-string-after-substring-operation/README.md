# Smallest String After Shifting a Substring

**Difficulty:** Medium · **Source:** [LeetCode 2734](https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/)

## Problem

Choose one non-empty substring and replace each letter by the previous one (`a` becomes `z`). Minimise the result.

## Example

```text
input:  "cbabc"
output: "baabc"
```

## Approach

Shift the **first block without `a`**. If the string is all `a`, the forced operation should change only the last letter.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
