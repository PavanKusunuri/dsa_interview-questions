# Count Palindromes of Length Five

**Difficulty:** Hard · **Source:** [LeetCode 2484](https://leetcode.com/problems/count-palindromic-subsequences/)

## Problem

Count the subsequences of a digit string that have length 5 and are palindromes, modulo 1e9+7.

## Example

```text
input:  "103301"
output: 2
```

## Approach

Such a palindrome is `a b ? b a`. Fix the **middle** position: multiply the number of `ab` pairs on the left by the number of `ba` pairs on the right, for all 100 digit pairs. Update both tables as the middle moves.

## Complexity

- Time: O(100 * n)
- Space: O(100)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
