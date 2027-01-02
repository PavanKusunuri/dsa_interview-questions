# Smallest Rearrangement with No Mirrored Match

**Difficulty:** Hard · **Source:** [LeetCode 3088](https://leetcode.com/problems/make-string-anti-palindrome/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Rearrange an even-length string so that `s[i] != s[n-1-i]` everywhere, as small as possible, or `-1`.

## Example

```text
input:  "abca"
output: "aabc"
```

## Approach

Sort. Only a letter straddling the **middle** causes clashes: swap its mirrored copies in the right half with the next different letters.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
