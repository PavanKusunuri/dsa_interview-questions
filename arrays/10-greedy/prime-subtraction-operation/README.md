# Prime Subtraction Operation

**Difficulty:** Medium · **Source:** [LeetCode 2601](https://leetcode.com/problems/prime-subtraction-operation/)

## Problem

Can subtracting at most one smaller prime from each element make the array strictly increasing?

## Example

```text
input:  [4, 9, 6, 10]
output: true
```

## Approach

Go left to right, making each element **as small as possible** while above the previous one.

## Complexity

- Time: O(n * primes)
- Space: O(primes)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
