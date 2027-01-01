# Sum of the Three Largest Prime Substrings

**Difficulty:** Medium · **Source:** [LeetCode 3556](https://leetcode.com/problems/sum-of-largest-prime-substrings/)

## Problem

Take all distinct primes formed by substrings of a digit string and add the three largest.

## Example

```text
input:  "12234"
output: 1469
```

## Approach

There are at most 55 substrings; test each by **trial division**.

## Complexity

- Time: O(n^2 * sqrt(V))
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
