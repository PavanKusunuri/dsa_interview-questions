# Super Palindromes

**Difficulty:** Hard · **Source:** [LeetCode 906](https://leetcode.com/problems/super-palindromes/)

## Problem

Count numbers in `[left, right]` that are palindromes and the square of a palindrome.

## Example

```text
input:  "4", "1000"
output: 4
```

## Approach

The root is at most `10^9`, so build palindromic roots from their first half (up to `10^5`), square them and test the result.

## Complexity

- Time: O(10^5 * digits)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
