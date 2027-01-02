# Most Frequent Prime

**Difficulty:** Medium · **Source:** [LeetCode 3044](https://leetcode.com/problems/most-frequent-prime/)

## Problem

Most frequent prime formed by reading digits in straight lines.

## Example

```text
input:  [[1, 1], [9, 9], [1, 1]]
output: 19
```

## Approach

**Walk all eight directions** from every cell and count the primes.

## Complexity

- Time: O(mn * L * sqrt(value))
- Space: O(mn * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
