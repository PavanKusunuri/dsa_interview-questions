# Find the Closest Palindrome

**Difficulty:** Hard · **Source:** [LeetCode 564](https://leetcode.com/problems/find-the-closest-palindrome/)

## Problem

Return the palindrome closest to the number `n` (not `n` itself); prefer the smaller on ties.

## Example

```text
input:  "123"
output: "121"
```

## Approach

Only a handful of candidates can win:
- Mirror the first half of `n`, and the first half plus or minus 1.
- The boundary cases `99...9` (one digit shorter) and `10...01` (one digit longer).

Pick the closest. Use big integers, since `n` can have 18 digits.

## Complexity

- Time: O(L)
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
