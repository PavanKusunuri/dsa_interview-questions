# Minimize Array Sum Using Divisible Replacements

**Difficulty:** Medium · **Source:** [LeetCode 3927](https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/)

## Problem

Smallest sum when elements can be replaced by their divisors in the array.

## Example

```text
input:  [3, 6, 2]
output: 7
```

## Approach

**Sieve over multiples** to give each value its smallest divisor present.

## Complexity

- Time: O(V log V + n)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
