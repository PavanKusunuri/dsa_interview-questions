# Valid Palindrome III (K-Palindrome)

**Difficulty:** Hard · **Source:** [LeetCode 1216](https://leetcode.com/problems/valid-palindrome-iii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Can `s` become a palindrome by removing at most `k` characters?

## Example

```text
input:  "abcdeca", 2
output: true
```

## Approach

The fewest removals is `n - (longest palindromic subsequence)`. Compare that with `k`.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
