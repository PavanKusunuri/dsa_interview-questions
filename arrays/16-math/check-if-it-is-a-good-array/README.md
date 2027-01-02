# Check If It Is a Good Array

**Difficulty:** Hard · **Source:** [LeetCode 1250](https://leetcode.com/problems/check-if-it-is-a-good-array/)

## Problem

Can integer multiples of some of the numbers sum to 1?

## Example

```text
input:  [12, 5, 7, 23]
output: true
```

## Approach

**Bezout's identity:** possible exactly when the gcd of the array is 1.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
