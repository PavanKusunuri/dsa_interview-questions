# Decrypt String from Alphabet to Integer Mapping

**Difficulty:** Easy · **Source:** [LeetCode 1309](https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/)

## Problem

`1`-`9` are `a`-`i`; `10#`-`26#` are `j`-`z`. Decode.

## Example

```text
input:  "10#11#12"
output: "jkab"
```

## Approach

A pattern that tries the two-digit `xx#` form before the single digit.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
